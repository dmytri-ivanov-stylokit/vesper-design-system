const fs=require('node:fs');
const esbuild=require('esbuild');

// Store shared SVG markup once, preserving each original path and category.
const iconPlugin=(compact=false)=>({name:'stylokit-templates',setup(build){
 build.onLoad({filter:/[\\/]stylokit[\\/]icons\.json$/},({path})=>{
  const icons=JSON.parse(fs.readFileSync(path,'utf8'));
  if(compact){
   // Include every literal icon used by the controls and their published examples.
   const used=new Set(['CircleDotsHorizontal']);
   for(const file of ['design-system.jsx','additional.jsx','application-components.jsx']){
    const source=fs.readFileSync('src/'+file,'utf8');
    for(const [,name] of source.matchAll(/["']([A-Z][a-zA-Z0-9]+)["']/g))used.add(name);
   }
   for(const name of Object.keys(icons))if(!used.has(name))delete icons[name];
  }
  const templates=[];
  const rows=Object.entries(icons).map(([name,{svg,category}])=>{
   const paths=[];
   const parts=svg.replace(/ d="([^"]+)"/g,(_,d)=>{paths.push(d);return ' d="|"' }).split('|');
   const key=JSON.stringify(parts);
   let i=templates.indexOf(key);
   if(i<0)i=templates.push(key)-1;
   if(parts.map((part,j)=>part+(paths[j]||'')).join('')!==svg)throw Error(name);
   return [name,category,i,...paths];
  });
  return {loader:'js',contents:'export default /* @__PURE__ */ (()=>{const templates=['+templates.join(',')+'];return Object.fromEntries('+JSON.stringify(rows)+'.map(([name,category,i,...paths])=>[name,{category,svg:templates[i].map((part,j)=>part+(paths[j]||"")).join("")}]))})()'};
 });
}});

// Both generated files use flat, single-line rules. Strip only properties
// redeclared by exactly the same selector later in the same cascade.
function compactVariants(css,overrides){
 const replaced=new Map();
 const rule=/^([^{}@]+)\{([^{}]+)\}$/;
 for(const line of overrides.split(/\r?\n/)){
  const match=rule.exec(line);
  if(!match)continue;
  const [,selector,body]=match;
  const keys=replaced.get(selector)||new Set();
  for(const part of body.split(';'))if(part.includes(':'))keys.add(part.split(':')[0].trim());
  replaced.set(selector,keys);
 }
 return css.split(/\r?\n/).map(line=>{
  const match=rule.exec(line);
  if(!match||!replaced.has(match[1])||line.includes('!important'))return line;
  const keep=match[2].split(';').filter(d=>d&&!replaced.get(match[1]).has(d.split(':')[0].trim()));
  return keep.length?match[1]+'{'+keep.join(';')+'}':'';
 }).join('\n');
}

// Fold only adjacent groups with identical ordered selectors. Sizes are
// mutually exclusive and :is() retains the original attribute specificity.
function foldSizes(css){
 const lines=css.split(/\r?\n/),out=[];
 const pattern=/^(\.lumina-theme\[data-lumina-theme(?:="Dark")?\] \.lu-[^{]+?)\[data-size="(lg|md|sm)"\]([^{]*)\{([^{}]+)\}$/;
 const groups=[];
 for(const line of lines){
  const match=pattern.exec(line);
  if(!match){groups.push({line});continue}
  const [,before,size,after,body]=match;
  if(groups.at(-1)?.size!==size)groups.push({size,rules:[]});
  groups.at(-1).rules.push({before,after,body,line});
 }
 for(let i=0;i<groups.length;i++){
  const a=groups[i],b=groups[i+1],c=groups[i+2];
  if(!a.size){out.push(a.line);continue}
  const same=g=>g.rules.length===a.rules.length&&g.rules.every(({before,after},k)=>before===a.rules[k].before&&after===a.rules[k].after);
  if(a.size!=='lg'||b?.size!=='md'||c?.size!=='sm'||!same(b)||!same(c)){
   out.push(...a.rules.map(r=>r.line));continue;
  }
  a.rules.forEach((rule,k)=>{
   const variants=[rule,b.rules[k],c.rules[k]];
   if(variants.every(r=>r.body===rule.body)){
    out.push(rule.before+':is([data-size="lg"],[data-size="md"],[data-size="sm"])'+rule.after+'{'+rule.body+'}');
   }else out.push(...variants.map(r=>r.line));
  });
  i+=2;
 }
 return out.join('\n');
}

function styles(){
 const read=file=>fs.readFileSync('public/'+file+'.css','utf8');
 const overrides=read('button-behavior');
 const blocks=['tokens','behavior-tokens','typography','design-system','component-variants','tag-variants','control-variants','layout-variants','navigation-details','effects','foundation-layout','extended-variants','extended-controls','button-behavior','application-tokens','application-components','additional','keyboard-focus'];
 // Preserve authored units in token values, also used for documentation and JSON exports.
 function compile(name){
  const raw=read(name);
  const source=name==='component-variants'?foldSizes(compactVariants(raw,overrides)):name==='button-behavior'?foldSizes(raw):raw;
  if(name.includes('tokens'))return source;
  return esbuild.transformSync(source,{loader:'css',minify:true,target:['chrome109','firefox115','safari16.4']}).code;
 }
 const compiled=Object.fromEntries(blocks.map(name=>[name,compile(name)]));
 const css=Object.values(compiled).join('\n');
 const base=['tokens','behavior-tokens','typography','design-system','effects','foundation-layout','application-tokens'].map(name=>compiled[name]).join('\n');
 fs.writeFileSync('dist/foundations.css',base.replaceAll('/vesper/fonts/','./fonts/'));

 fs.writeFileSync('dist/styles.css',css.replaceAll('/vesper/fonts/','./fonts/'));
}

async function build() {
  fs.cpSync('assets','dist',{recursive:true});
  for(const compact of [false,true]) {
    await esbuild.build({
      entryPoints:['src/index.jsx'], bundle:true, format:'esm', target:'es2022',
      external:['react','react-dom'], plugins:[iconPlugin(compact)],
      outfile:compact?'dist/compact.js':'dist/index.js'
    });
  }
  styles();
  fs.copyFileSync('src/index.d.ts','dist/index.d.ts');
}
build().catch(error => { console.error(error); process.exitCode=1; });
