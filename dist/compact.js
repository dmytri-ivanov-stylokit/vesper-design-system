// src/control-hooks.js
import React, { useEffect } from "react";
function useFormReset(ref, callback) {
  const latest = React.useRef(callback);
  latest.current = callback;
  useEffect(() => {
    const form = ref.current?.form;
    if (!form) return;
    let request;
    function reset() {
      request = requestAnimationFrame(() => latest.current());
    }
    form.addEventListener("reset", reset);
    return () => {
      form.removeEventListener("reset", reset);
      if (request) cancelAnimationFrame(request);
    };
  }, [ref]);
}
function useMenuPlacement(root, anchor, open, selector, { align = "start", matchWidth = false, previewOpen = false, placement = "auto" } = {}) {
  React.useLayoutEffect(() => {
    if (!open || !root.current) return;
    const menu = root.current.querySelector(selector), trigger = anchor.current || root.current;
    if (!menu || !trigger) return;
    if (previewOpen) {
      menu.style.position = "absolute";
      menu.style.top = "calc(100% + 8px)";
      menu.style.left = matchWidth ? "-4px" : "0";
      menu.style.right = "auto";
      menu.dataset.placement = "bottom";
      return;
    }
    if (placement === "bottom") {
      const previous = trigger.style.scrollMarginBottom;
      trigger.style.scrollMarginBottom = Math.min(menu.scrollHeight + 16, Math.max(0, window.innerHeight - trigger.offsetHeight - 88)) + "px";
      trigger.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "instant" });
      trigger.style.scrollMarginBottom = previous;
    }
    const viewport = window.visualViewport;
    let frame = 0;
    function position() {
      const rect = trigger.getBoundingClientRect(), margin = 8, gap = 8;
      const left = viewport?.offsetLeft || 0, top = viewport?.offsetTop || 0;
      const right = left + (viewport?.width || window.innerWidth), bottom = top + (viewport?.height || window.innerHeight);
      if (rect.bottom <= top || rect.top >= bottom || rect.right <= left || rect.left >= right) {
        menu.style.visibility = "hidden";
        return;
      }
      menu.style.visibility = "";
      menu.style.position = "fixed";
      menu.style.right = "auto";
      menu.style.bottom = "auto";
      menu.style.transform = "none";
      menu.style.maxWidth = Math.max(0, right - left - margin * 2) + "px";
      menu.style.minWidth = matchWidth ? "0" : "";
      if (matchWidth) menu.style.width = Math.min(rect.width + 8, right - left - margin * 2) + "px";
      const width = menu.getBoundingClientRect().width;
      const x = align === "end" && !root.current.closest(".catalog-open-menu") ? rect.right - width : rect.left - (matchWidth ? 4 : 0);
      const below = bottom - rect.bottom - gap - margin, above = rect.top - top - gap - margin;
      const height = menu.scrollHeight + menu.offsetHeight - menu.clientHeight, flip = placement !== "bottom" && below < height && above > below;
      const available = Math.max(0, flip ? above : below);
      menu.style.maxHeight = available + "px";
      menu.style.overflowY = "auto";
      menu.style.left = Math.round(Math.max(left + margin, Math.min(x, right - margin - width)) * 64) / 64 + "px";
      menu.style.top = Math.round((flip ? Math.max(top + margin, rect.top - gap - menu.getBoundingClientRect().height) : rect.bottom + gap) * 64) / 64 + "px";
      menu.dataset.placement = flip ? "top" : "bottom";
    }
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(position);
    };
    position();
    window.addEventListener("resize", schedule);
    window.addEventListener("scroll", schedule, true);
    viewport?.addEventListener("resize", schedule);
    viewport?.addEventListener("scroll", schedule);
    const observer = new ResizeObserver(schedule);
    observer.observe(trigger);
    observer.observe(menu);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("resize", schedule);
      window.removeEventListener("scroll", schedule, true);
      viewport?.removeEventListener("resize", schedule);
      viewport?.removeEventListener("scroll", schedule);
    };
  }, [root, anchor, open, selector, align, matchWidth, previewOpen, placement]);
}

// src/design-system.jsx
import React2, { createContext, forwardRef, useContext, useEffect as useEffect2, useId, useState } from "react";

// public/vendor/stylokit/icons.json
var icons_default = /* @__PURE__ */ (() => {
  const templates = [['<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="24" height="24" aria-hidden="true" focusable="false"><path d="', '" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></svg>'], ['<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="24" height="24" aria-hidden="true" focusable="false"><path d="', '" stroke="currentColor" stroke-width="2" stroke-linecap="round"></path></svg>'], ['<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="24" height="24" aria-hidden="true" focusable="false"><path d="', '" stroke="currentColor" stroke-width="2" stroke-linejoin="round"></path></svg>'], ['<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="24" height="24" aria-hidden="true" focusable="false"><path d="', '" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path><path d="', '" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></svg>']];
  return Object.fromEntries([["CircleExclamation", "alert", 0, "M12 8V13M12 16H12.01M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z"], ["CircleInformation", "alert", 0, "M12 11V16M12 8H12.01M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z"], ["TriangleExclamation", "alert", 0, "M11.9987 16.9999H12.0087M11.9987 9.99995V13.9999M6.41075 20.9999H17.5866C19.3683 20.9999 20.2591 20.9999 20.7816 20.6253C21.2375 20.2983 21.5352 19.7949 21.6019 19.2379C21.6784 18.5995 21.2491 17.8189 20.3905 16.2578L14.8026 6.09793C13.8884 4.43578 13.4313 3.6047 12.8273 3.32975C12.3009 3.09012 11.6965 3.09012 11.1701 3.32975C10.5661 3.6047 10.109 4.43578 9.19479 6.09793L3.60686 16.2578C2.74824 17.8189 2.31894 18.5995 2.39543 19.2379C2.46217 19.7949 2.75982 20.2983 3.21575 20.6253C3.73826 20.9999 4.62909 20.9999 6.41075 20.9999Z"], ["XAlphabet", "alphabet", 0, "M6 18.0001L18 6.00006M6 6.00006L18 18.0001"], ["ArrowDown", "arrow", 0, "M18 13L12 19L6 13M12 19V5"], ["ArrowLeft", "arrow", 0, "M5 12H19M11 18L5 12L11 6"], ["ArrowRight", "arrow", 0, "M5 12H19M13 18L19 12L13 6"], ["ArrowUp", "arrow", 0, "M12 5V19M18 11L12 5L6 11"], ["ChevronDown", "arrow", 0, "M6 9L12 15L18 9"], ["ChevronLeft", "arrow", 0, "M15 6L9 12L15 18"], ["ChevronRight", "arrow", 0, "M9 6L15 12L9 18"], ["Download", "arrow", 0, "M18 14C18.9319 14 19.3978 14 19.7654 14.1522C20.2554 14.3552 20.6448 14.7446 20.8478 15.2346C21 15.6022 21 16.0681 21 17C21 17.9319 21 18.3978 20.8478 18.7654C20.6448 19.2554 20.2554 19.6448 19.7654 19.8478C19.3978 20 18.9319 20 18 20H6C5.06812 20 4.60218 20 4.23463 19.8478C3.74458 19.6448 3.35523 19.2554 3.15224 18.7654C3 18.3978 3 17.9319 3 17C3 16.0681 3 15.6022 3.15224 15.2346C3.35523 14.7446 3.74458 14.3552 4.23463 14.1522C4.60218 14 5.06812 14 6 14M17 17H17.01M15 12L12 15L9 12M12 15V4"], ["Calendar", "business", 0, "M7 7V3M17 7V3M3 11H21M6.2 21H17.8C18.9201 21 19.4802 21 19.908 20.782C20.2843 20.5903 20.5903 20.2843 20.782 19.908C21 19.4802 21 18.9201 21 17.8V8.2C21 7.07989 21 6.51984 20.782 6.09202C20.5903 5.71569 20.2843 5.40973 19.908 5.21799C19.4802 5 18.9201 5 17.8 5H6.2C5.0799 5 4.51984 5 4.09202 5.21799C3.71569 5.40973 3.40973 5.71569 3.21799 6.09202C3 6.51984 3 7.07989 3 8.2V17.8C3 18.9201 3 19.4802 3.21799 19.908C3.40973 20.2843 3.71569 20.5903 4.09202 20.782C4.51984 21 5.07989 21 6.2 21Z"], ["Sidebar", "coding", 0, "M11 5V19M6 8H8M6 11H8M6 14H8M6.2 19H17.8C18.9201 19 19.4802 19 19.908 18.782C20.2843 18.5903 20.5903 18.2843 20.782 17.908C21 17.4802 21 16.9201 21 15.8V8.2C21 7.0799 21 6.51984 20.782 6.09202C20.5903 5.71569 20.2843 5.40973 19.908 5.21799C19.4802 5 18.9201 5 17.8 5H6.2C5.0799 5 4.51984 5 4.09202 5.21799C3.71569 5.40973 3.40973 5.71569 3.21799 6.09202C3 6.51984 3 7.07989 3 8.2V15.8C3 16.9201 3 17.4802 3.21799 17.908C3.40973 18.2843 3.71569 18.5903 4.09202 18.782C4.51984 19 5.07989 19 6.2 19Z"], ["Mail", "communication", 0, "M3 8L8.44992 11.6333C9.73295 12.4886 10.3745 12.9163 11.0678 13.0825C11.6806 13.2293 12.3194 13.2293 12.9322 13.0825C13.6255 12.9163 14.2671 12.4886 15.5501 11.6333L21 8M6.2 19H17.8C18.9201 19 19.4802 19 19.908 18.782C20.2843 18.5903 20.5903 18.2843 20.782 17.908C21 17.4802 21 16.9201 21 15.8V8.2C21 7.0799 21 6.51984 20.782 6.09202C20.5903 5.71569 20.2843 5.40973 19.908 5.21799C19.4802 5 18.9201 5 17.8 5H6.2C5.0799 5 4.51984 5 4.09202 5.21799C3.71569 5.40973 3.40973 5.71569 3.21799 6.09202C3 6.51984 3 7.07989 3 8.2V15.8C3 16.9201 3 17.4802 3.21799 17.908C3.40973 18.2843 3.71569 18.5903 4.09202 18.782C4.51984 19 5.07989 19 6.2 19Z"], ["CircleDotsHorizontal", "editing", 0, "M12 12H12.01M16 12H16.01M8 12H8.01M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z"], ["Minus", "editing", 0, "M6 12L18 12"], ["Plus", "editing", 0, "M6 12L18 12M12 6L12 18"], ["Link", "energy", 1, "M8 12L16 12M10 7H8C5.23858 7 3 9.23858 3 12C3 14.7614 5.23858 17 8 17H10M14 7H16C18.7614 7 21 9.23858 21 12C21 14.7614 18.7614 17 16 17H14"], ["File", "files", 0, "M13 3.08982V7.4C13 7.96005 13 8.24008 13.109 8.45399C13.2049 8.64215 13.3578 8.79513 13.546 8.89101C13.7599 9 14.0399 9 14.6 9H18.9102M12.3373 3H6.6C6.03995 3 5.75992 3 5.54601 3.10899C5.35785 3.20487 5.20487 3.35785 5.10899 3.54601C5 3.75992 5 4.03995 5 4.6V19.4C5 19.9601 5 20.2401 5.10899 20.454C5.20487 20.6422 5.35785 20.7951 5.54601 20.891C5.75992 21 6.03995 21 6.6 21H17.4C17.9601 21 18.2401 21 18.454 20.891C18.6422 20.7951 18.7951 20.6422 18.891 20.454C19 20.2401 19 19.9601 19 19.4V9.66274C19 9.41815 19 9.29586 18.9724 9.18077C18.9479 9.07873 18.9075 8.98119 18.8526 8.89172C18.7908 8.7908 18.7043 8.70432 18.5314 8.53137L13.4686 3.46863C13.2957 3.29568 13.2092 3.2092 13.1083 3.14736C13.0188 3.09253 12.9213 3.05213 12.8192 3.02763C12.7041 3 12.5818 3 12.3373 3Z"], ["Files", "files", 0, "M9 7H6.6C6.03995 7 5.75992 7 5.54601 7.10899C5.35785 7.20487 5.20487 7.35785 5.10899 7.54601C5 7.75992 5 8.03995 5 8.6V19.4C5 19.9601 5 20.2401 5.10899 20.454C5.20487 20.6422 5.35785 20.7951 5.54601 20.891C5.75992 21 6.03995 21 6.6 21H13.4C13.9601 21 14.2401 21 14.454 20.891C14.6422 20.7951 14.7951 20.6422 14.891 20.454C15 20.2401 15 19.9601 15 19.4V17M18.9102 8H15.6C15.0399 8 14.7599 8 14.546 7.89101C14.3578 7.79513 14.2049 7.64215 14.109 7.45399C14 7.24008 14 6.96005 14 6.4V3.08982M14 3.08982C14.0372 3.10674 14.0733 3.12595 14.1083 3.14736C14.2092 3.2092 14.2957 3.29568 14.4686 3.46863L18.5314 7.53137C18.7043 7.70432 18.7908 7.7908 18.8526 7.89172C18.874 7.92665 18.8933 7.96282 18.9102 8C18.9366 8.05805 18.9574 8.11857 18.9724 8.18077C19 8.29586 19 8.41815 19 8.66274V15.4C19 15.9601 19 16.2401 18.891 16.454C18.7951 16.6422 18.6422 16.7951 18.454 16.891C18.2401 17 17.9601 17 17.4 17H10.6C10.0399 17 9.75992 17 9.54601 16.891C9.35785 16.7951 9.20487 16.6422 9.10899 16.454C9 16.2401 9 15.9601 9 15.4V4.6C9 4.03995 9 3.75992 9.10899 3.54601C9.20487 3.35785 9.35785 3.20487 9.54601 3.10899C9.75992 3 10.0399 3 10.6 3H13.3373C13.5818 3 13.7041 3 13.8192 3.02763C13.8814 3.04256 13.942 3.0634 14 3.08982Z"], ["Folder", "files", 2, "M3 8.2C3 7.07989 3 6.51984 3.21799 6.09202C3.40973 5.71569 3.71569 5.40973 4.09202 5.21799C4.51984 5 5.07989 5 6.2 5H9.67452C10.1637 5 10.4083 5 10.6385 5.05526C10.8425 5.10425 11.0376 5.18506 11.2166 5.29472C11.4184 5.4184 11.5914 5.59135 11.9373 5.93726L12.0627 6.06274C12.4086 6.40865 12.5816 6.5816 12.7834 6.70528C12.9624 6.81494 13.1575 6.89575 13.3615 6.94474C13.5917 7 13.8363 7 14.3255 7H17.8C18.9201 7 19.4802 7 19.908 7.21799C20.2843 7.40973 20.5903 7.71569 20.782 8.09202C21 8.51984 21 9.0799 21 10.2V15.8C21 16.9201 21 17.4802 20.782 17.908C20.5903 18.2843 20.2843 18.5903 19.908 18.782C19.4802 19 18.9201 19 17.8 19H6.2C5.07989 19 4.51984 19 4.09202 18.782C3.71569 18.5903 3.40973 18.2843 3.21799 17.908C3 17.4802 3 16.9201 3 15.8V8.2Z"], ["ImageCircle", "image", 0, "M13.6471 16.375L12.0958 14.9623C11.3351 14.2694 10.9547 13.923 10.5236 13.7918C10.1439 13.6762 9.73844 13.6762 9.35878 13.7918C8.92768 13.923 8.5473 14.2694 7.78652 14.9623L5 17.5M13.6471 16.375L16.5294 19M13.6471 16.375L13.9634 16.0873C14.7242 15.3944 15.1046 15.048 15.5356 14.9168C15.9153 14.8012 16.3208 14.8012 16.7004 14.9168C17.1315 15.048 17.5119 15.3944 18.2727 16.0873L19.0004 16.75M17 9C17 10.1046 16.1046 11 15 11C13.8954 11 13 10.1046 13 9C13 7.89543 13.8954 7 15 7C16.1046 7 17 7.89543 17 9ZM21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z"], ["Search", "maps", 1, "M15.8018 15.8047L20.9999 20.9999M18 10.5C18 14.6421 14.6421 18 10.5 18C6.35786 18 3 14.6421 3 10.5C3 6.35786 6.35786 3 10.5 3C14.6421 3 18 6.35786 18 10.5Z"], ["Pause", "media playback", 0, "M7 4V20M17 4V20"], ["Play", "media playback", 2, "M17.7235 10.4824C18.4847 10.9898 18.8653 11.2435 18.9979 11.5633C19.1138 11.8429 19.1138 12.1571 18.9979 12.4367C18.8653 12.7565 18.4847 13.0102 17.7235 13.5177L7.83577 20.1095C6.91459 20.7236 6.454 21.0307 6.07205 21.0079C5.73931 20.988 5.43194 20.8235 5.23084 20.5577C5 20.2525 5 19.699 5 18.5918V5.40819C5 4.30106 5 3.7475 5.23084 3.44236C5.43194 3.17652 5.73931 3.01202 6.07205 2.99215C6.454 2.96935 6.91459 3.27641 7.83577 3.89053L17.7235 10.4824Z"], ["Eye", "medical & health", 3, "M14.999 12C14.999 13.6569 13.6559 15 11.999 15C10.3422 15 8.99902 13.6569 8.99902 12C8.99902 10.3431 10.3422 9 11.999 9C13.6559 9 14.999 10.3431 14.999 12Z", "M11.9992 5C7.52159 5 3.73131 7.94288 2.45703 12C3.73128 16.0571 7.52159 19 11.9992 19C16.4769 19 20.2672 16.0571 21.5414 12C20.2672 7.94291 16.4769 5 11.9992 5Z"], ["User", "people", 3, "M16 7C16 9.20914 14.2091 11 12 11C9.79086 11 8 9.20914 8 7C8 4.79086 9.79086 3 12 3C14.2091 3 16 4.79086 16 7Z", "M12 14C8.13401 14 5 17.134 5 21H19C19 17.134 15.866 14 12 14Z"], ["Lock", "security", 0, "M17 10V8C17 5.23858 14.7614 3 12 3C9.23858 3 7 5.23858 7 8V10M12 14.5V16.5M8.8 21H15.2C16.8802 21 17.7202 21 18.362 20.673C18.9265 20.3854 19.3854 19.9265 19.673 19.362C20 18.7202 20 17.8802 20 16.2V14.8C20 13.1198 20 12.2798 19.673 11.638C19.3854 11.0735 18.9265 10.6146 18.362 10.327C17.7202 10 16.8802 10 15.2 10H8.8C7.11984 10 6.27976 10 5.63803 10.327C5.07354 10.6146 4.6146 11.0735 4.32698 11.638C4 12.2798 4 13.1198 4 14.8V16.2C4 17.8802 4 18.7202 4.32698 19.362C4.6146 19.9265 5.07354 20.3854 5.63803 20.673C6.27976 21 7.11984 21 8.8 21Z"], ["Loader", "spinners", 0, "M12 18V21M16.2422 16.2422L18.3633 18.3633M7.75781 16.2422L5.63477 18.3652M12 3V6M18 12H21M18.3652 5.63477L16.2441 7.75586M5.63672 5.63672L7.75977 7.75977M3 12H6"], ["Check", "text formatting", 0, "M4 12.6667L8.92308 18L20 6"], ["CircleCheck", "text formatting", 0, "M8 12.3333L10.4615 15L16 9M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z"], ["Bell", "time", 1, "M14.9984 17H18.3923C19.6507 17 20.2799 17 20.4123 16.9023C20.5611 16.7925 20.5974 16.7277 20.6135 16.5436C20.6278 16.3797 20.2422 15.7486 19.4709 14.4866C18.6745 13.1835 17.9984 11.2862 17.9984 8.6C17.9984 7.11479 17.3662 5.69041 16.241 4.6402C15.1158 3.59 13.5897 3 11.9984 3C10.4071 3 8.88093 3.59 7.75571 4.6402C6.63049 5.69041 5.99835 7.11479 5.99835 8.6C5.99835 11.2862 5.32216 13.1835 4.52581 14.4866C3.75451 15.7486 3.36886 16.3797 3.3832 16.5436C3.3993 16.7277 3.43564 16.7925 3.58438 16.9023C3.71676 17 4.34598 17 5.6044 17H8.99835M14.9984 17V18C14.9984 19.6569 13.6552 21 11.9984 21C10.3415 21 8.99835 19.6569 8.99835 18V17M14.9984 17H8.99835"], ["Clock", "time", 0, "M15.5 14.5L12 12V7M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z"]].map(([name, category, i, ...paths]) => [name, { category, svg: templates[i].map((part, j) => part + (paths[j] || "")).join("") }]));
})();

// src/typography.json
var typography_default = {
  "heading-6xl": {
    name: "Heading 6xl",
    sourceName: "Heading/Heading 5xl",
    sourceId: "54:25661",
    family: "Inter",
    weight: 600,
    size: 60,
    lineHeight: 72,
    letterSpacing: 0,
    transform: "none",
    decoration: "none"
  },
  "heading-5xl": {
    name: "Heading 5xl",
    sourceName: "Heading/Heading 5xl",
    sourceId: "408:40876",
    family: "Inter",
    weight: 600,
    size: 48,
    lineHeight: 56,
    letterSpacing: 0,
    transform: "none",
    decoration: "none"
  },
  "heading-4xl": {
    name: "Heading 4xl",
    sourceName: "Heading/Heading 4xl",
    sourceId: "54:25662",
    family: "Inter",
    weight: 600,
    size: 36,
    lineHeight: 44,
    letterSpacing: 0,
    transform: "none",
    decoration: "none"
  },
  "heading-3xl": {
    name: "Heading 3xl",
    sourceName: "Heading/Heading 3xl",
    sourceId: "54:25663",
    family: "Inter",
    weight: 600,
    size: 30,
    lineHeight: 38,
    letterSpacing: 0,
    transform: "none",
    decoration: "none"
  },
  "heading-2xl": {
    name: "Heading 2xl",
    sourceName: "Heading/Heading 2xl",
    sourceId: "54:25664",
    family: "Inter",
    weight: 600,
    size: 24,
    lineHeight: 32,
    letterSpacing: 0,
    transform: "none",
    decoration: "none"
  },
  "heading-xl": {
    name: "Heading xl",
    sourceName: "Heading/Heading xl",
    sourceId: "54:25665",
    family: "Inter",
    weight: 600,
    size: 20,
    lineHeight: 30,
    letterSpacing: 0,
    transform: "none",
    decoration: "none"
  },
  "heading-lg": {
    name: "Heading lg",
    sourceName: "Heading/Heading lg",
    sourceId: "54:25666",
    family: "Inter",
    weight: 500,
    size: 18,
    lineHeight: 28,
    letterSpacing: 0,
    transform: "none",
    decoration: "none"
  },
  "heading-md": {
    name: "Heading md",
    sourceName: "Heading/Heading md",
    sourceId: "54:25667",
    family: "Inter",
    weight: 500,
    size: 16,
    lineHeight: 24,
    letterSpacing: 0,
    transform: "none",
    decoration: "none"
  },
  "heading-sm": {
    name: "Heading sm",
    sourceName: "Heading/Heading sm",
    sourceId: "54:25668",
    family: "Inter",
    weight: 500,
    size: 14,
    lineHeight: 20,
    letterSpacing: 0,
    transform: "none",
    decoration: "none"
  },
  "body-lg": {
    name: "Body lg",
    sourceName: "Body/Body lg",
    sourceId: "54:25669",
    family: "Inter",
    weight: 400,
    size: 18,
    lineHeight: 28,
    letterSpacing: 0,
    transform: "none",
    decoration: "none"
  },
  "body-lg-medium": {
    name: "Body lg | medium",
    sourceName: "Body/Body lg | medium",
    sourceId: "54:25670",
    family: "Inter",
    weight: 500,
    size: 18,
    lineHeight: 28,
    letterSpacing: 0,
    transform: "none",
    decoration: "none"
  },
  "body-md": {
    name: "Body md",
    sourceName: "Body/Body md",
    sourceId: "54:25671",
    family: "Inter",
    weight: 400,
    size: 16,
    lineHeight: 24,
    letterSpacing: 0,
    transform: "none",
    decoration: "none"
  },
  "body-md-medium": {
    name: "Body md | medium",
    sourceName: "Body/Body md | medium",
    sourceId: "54:25672",
    family: "Inter",
    weight: 500,
    size: 16,
    lineHeight: 24,
    letterSpacing: 0,
    transform: "none",
    decoration: "none"
  },
  "body-md-underline": {
    name: "Body md | underline",
    sourceName: "Body/Body md | underline",
    sourceId: "100:679",
    family: "Inter",
    weight: 500,
    size: 16,
    lineHeight: 24,
    letterSpacing: 0,
    transform: "none",
    decoration: "underline"
  },
  "body-sm": {
    name: "Body sm",
    sourceName: "Body/Body sm",
    sourceId: "54:25673",
    family: "Inter",
    weight: 400,
    size: 14,
    lineHeight: 20,
    letterSpacing: 0,
    transform: "none",
    decoration: "none"
  },
  "body-sm-medium": {
    name: "Body sm | medium",
    sourceName: "Body/Body sm | medium",
    sourceId: "54:25674",
    family: "Inter",
    weight: 500,
    size: 14,
    lineHeight: 20,
    letterSpacing: 0,
    transform: "none",
    decoration: "none"
  },
  "body-sm-underline": {
    name: "Body sm | underline",
    sourceName: "Body/Body sm | underline",
    sourceId: "100:659",
    family: "Inter",
    weight: 500,
    size: 14,
    lineHeight: 20,
    letterSpacing: 0,
    transform: "none",
    decoration: "underline"
  },
  "body-sm-uppercase": {
    name: "Body sm | uppercase",
    sourceName: "Body/Body sm | uppercase",
    sourceId: "54:25675",
    family: "Inter",
    weight: 400,
    size: 14,
    lineHeight: 20,
    letterSpacing: 0,
    transform: "uppercase",
    decoration: "none"
  },
  "body-xs": {
    name: "Body xs",
    sourceName: "Body/Body xs",
    sourceId: "54:25676",
    family: "Inter",
    weight: 400,
    size: 12,
    lineHeight: 16,
    letterSpacing: 0,
    transform: "none",
    decoration: "none"
  },
  "body-xs-medium": {
    name: "Body xs | medium",
    sourceName: "Body/Body xs | medium",
    sourceId: "54:25677",
    family: "Inter",
    weight: 500,
    size: 12,
    lineHeight: 16,
    letterSpacing: 0,
    transform: "none",
    decoration: "none"
  },
  "body-xs-underline": {
    name: "Body xs | underline",
    sourceName: "Body/Body xs | underline",
    sourceId: "100:660",
    family: "Inter",
    weight: 500,
    size: 12,
    lineHeight: 16,
    letterSpacing: 0,
    transform: "none",
    decoration: "underline"
  },
  "body-xs-uppercase": {
    name: "Body xs | UPPERCASE",
    sourceName: "Body/Body xs | uppercase",
    sourceId: "94:42881",
    family: "Inter",
    weight: 500,
    size: 12,
    lineHeight: 16,
    letterSpacing: 0,
    transform: "uppercase",
    decoration: "none"
  },
  "body-2xs": {
    name: "Body 2xs",
    sourceName: "Body/Body 2xs",
    sourceId: "94:46161",
    family: "Inter",
    weight: 400,
    size: 10,
    lineHeight: 16,
    letterSpacing: 0,
    transform: "none",
    decoration: "none"
  },
  "body-2xs-medium": {
    name: "Body 2xs | medium",
    sourceName: "Body/Body 2xs | medium",
    sourceId: "94:46162",
    family: "Inter",
    weight: 500,
    size: 10,
    lineHeight: 16,
    letterSpacing: 0,
    transform: "none",
    decoration: "none"
  },
  "body-2xs-uppercase": {
    name: "Body 2xs | UPPERCASE",
    sourceName: "Body/Body 2xs | uppercase",
    sourceId: "94:46163",
    family: "Inter",
    weight: 500,
    size: 10,
    lineHeight: 16,
    letterSpacing: 0,
    transform: "uppercase",
    decoration: "none"
  },
  "paragraph-lg": {
    name: "Paragraph lg",
    sourceName: "Paragraph/Normal/18 | lg",
    sourceId: "9374:72201",
    family: "Inter",
    weight: 400,
    size: 18,
    lineHeight: 28,
    letterSpacing: 0,
    transform: "none",
    decoration: "none"
  },
  "paragraph-lg-medium": {
    name: "Paragraph lg | medium",
    sourceName: "Paragraph/Medium/18 | lg",
    sourceId: "9756:255348",
    family: "Inter",
    weight: 500,
    size: 18,
    lineHeight: 28,
    letterSpacing: 0,
    transform: "none",
    decoration: "none"
  },
  "paragraph-md": {
    name: "Paragraph md",
    sourceName: "Paragraph/Normal/16 | md",
    sourceId: "9374:72200",
    family: "Inter",
    weight: 400,
    size: 16,
    lineHeight: 26,
    letterSpacing: 0,
    transform: "none",
    decoration: "none"
  },
  "paragraph-md-medium": {
    name: "Paragraph md | medium",
    sourceName: "Paragraph/Medium/16 | md",
    sourceId: "9756:255347",
    family: "Inter",
    weight: 500,
    size: 16,
    lineHeight: 26,
    letterSpacing: 0,
    transform: "none",
    decoration: "none"
  },
  "paragraph-sm": {
    name: "Paragraph sm",
    sourceName: "Paragraph/Normal/14 | sm",
    sourceId: "9374:72199",
    family: "Inter",
    weight: 400,
    size: 14,
    lineHeight: 22,
    letterSpacing: 0,
    transform: "none",
    decoration: "none"
  },
  "paragraph-sm-medium": {
    name: "Paragraph sm | medium",
    sourceName: "Paragraph/Medium/14 | sm",
    sourceId: "9756:255346",
    family: "Inter",
    weight: 500,
    size: 14,
    lineHeight: 22,
    letterSpacing: 0,
    transform: "none",
    decoration: "none"
  },
  "paragraph-xs": {
    name: "Paragraph xs",
    sourceName: "Paragraph/Normal/12 | xs",
    sourceId: "9374:72198",
    family: "Inter",
    weight: 400,
    size: 12,
    lineHeight: 20,
    letterSpacing: 0,
    transform: "none",
    decoration: "none"
  },
  "paragraph-xs-medium": {
    name: "Paragraph xs | medium",
    sourceName: "Paragraph/Medium/12 | xs",
    sourceId: "9756:255345",
    family: "Inter",
    weight: 500,
    size: 12,
    lineHeight: 20,
    letterSpacing: 0,
    transform: "none",
    decoration: "none"
  }
};

// src/variants.json
var variants_default = {
  Button: {
    Button: {
      count: 600,
      options: {
        Type: [
          "Primary",
          "Inverse",
          "Secondary",
          "Tertiary",
          "Ghost",
          "Link",
          "Link color",
          "Link inverse"
        ],
        Size: [
          "lg",
          "md",
          "sm"
        ],
        State: [
          "Disabled",
          "Pressed",
          "Hover",
          "Focused",
          "Default"
        ],
        Info: [
          "False",
          "True"
        ],
        Warning: [
          "False",
          "True"
        ],
        Critical: [
          "False",
          "True"
        ],
        Success: [
          "False",
          "True"
        ]
      },
      sizes: {
        lg: {
          widths: [
            140,
            108
          ],
          heights: [
            44,
            24
          ]
        },
        md: {
          widths: [
            129,
            101
          ],
          heights: [
            40,
            20
          ]
        },
        sm: {
          widths: [
            113,
            93
          ],
          heights: [
            32,
            20
          ]
        }
      }
    },
    "Icon button": {
      count: 700,
      options: {
        Type: [
          "Inverse",
          "Ghost",
          "Tertiary",
          "Secondary",
          "Primary",
          "Ghost color",
          "Ghost-secondary"
        ],
        State: [
          "Disabled",
          "Focused",
          "Pressed",
          "Hover",
          "Default"
        ],
        Size: [
          "sm",
          "md",
          "lg",
          "xs"
        ],
        Info: [
          "False",
          "True"
        ],
        Warning: [
          "False",
          "True"
        ],
        Critical: [
          "True",
          "False"
        ],
        Success: [
          "False",
          "True"
        ]
      },
      sizes: {
        sm: {
          widths: [
            32
          ],
          heights: [
            32
          ]
        },
        md: {
          widths: [
            40
          ],
          heights: [
            40
          ]
        },
        lg: {
          widths: [
            44
          ],
          heights: [
            44
          ]
        },
        xs: {
          widths: [
            24
          ],
          heights: [
            24
          ]
        }
      }
    }
  },
  Badge: {
    Badge: {
      count: 54,
      options: {
        Color: [
          "Gray",
          "Brand",
          "Info",
          "Warning",
          "Critical",
          "Success"
        ],
        Size: [
          "sm",
          "md",
          "lg"
        ],
        Strong: [
          "False",
          "True"
        ],
        Borderless: [
          "True",
          "False"
        ]
      },
      sizes: {
        sm: {
          widths: [
            78
          ],
          heights: [
            20
          ]
        },
        md: {
          widths: [
            94
          ],
          heights: [
            24
          ]
        },
        lg: {
          widths: [
            102
          ],
          heights: [
            28
          ]
        }
      }
    },
    "Counter badge": {
      count: 18,
      options: {
        Color: [
          "Gray",
          "Brand",
          "Info",
          "Warning",
          "Critical",
          "Success"
        ],
        Size: [
          "sm"
        ],
        Strong: [
          "False",
          "True"
        ],
        Borderless: [
          "True",
          "False"
        ]
      },
      sizes: {
        sm: {
          widths: [
            20
          ],
          heights: [
            20
          ]
        }
      }
    }
  },
  Avatar: {
    Avatar: {
      count: 96,
      options: {
        Size: [
          "xs",
          "2xs",
          "md",
          "sm",
          "lg",
          "xl",
          "2xl",
          "3xs"
        ],
        Initials: [
          "False",
          "True"
        ],
        Placeholder: [
          "False",
          "True"
        ],
        State: [
          "Hover",
          "Default",
          "Focused",
          "Disabled"
        ]
      },
      sizes: {
        xs: {
          widths: [
            24
          ],
          heights: [
            24
          ]
        },
        "2xs": {
          widths: [
            20
          ],
          heights: [
            20
          ]
        },
        md: {
          widths: [
            40
          ],
          heights: [
            40
          ]
        },
        sm: {
          widths: [
            32
          ],
          heights: [
            32
          ]
        },
        lg: {
          widths: [
            48
          ],
          heights: [
            48
          ]
        },
        xl: {
          widths: [
            56
          ],
          heights: [
            56
          ]
        },
        "2xl": {
          widths: [
            64
          ],
          heights: [
            64
          ]
        },
        "3xs": {
          widths: [
            16
          ],
          heights: [
            16
          ]
        }
      }
    },
    "_Base status": {
      count: 35,
      options: {
        Size: [
          "2xs",
          "xs",
          "sm",
          "md",
          "lg",
          "xl",
          "2xl"
        ],
        Online: [
          "True",
          "False"
        ],
        Away: [
          "False",
          "True"
        ],
        Busy: [
          "False",
          "True"
        ],
        Offline: [
          "False",
          "True"
        ],
        Verified: [
          "False",
          "True"
        ]
      },
      sizes: {
        "2xs": {
          widths: [
            6
          ],
          heights: [
            6
          ]
        },
        xs: {
          widths: [
            8
          ],
          heights: [
            8
          ]
        },
        sm: {
          widths: [
            10
          ],
          heights: [
            10
          ]
        },
        md: {
          widths: [
            12
          ],
          heights: [
            12
          ]
        },
        lg: {
          widths: [
            14
          ],
          heights: [
            14
          ]
        },
        xl: {
          widths: [
            16
          ],
          heights: [
            16
          ]
        },
        "2xl": {
          widths: [
            20
          ],
          heights: [
            20
          ]
        }
      }
    },
    "Avatar with status": {
      count: 42,
      options: {
        Events: [
          "False",
          "True"
        ],
        Size: [
          "2xl",
          "xl",
          "lg",
          "md",
          "sm",
          "xs",
          "2xs"
        ],
        Image: [
          "False",
          "True"
        ],
        Initials: [
          "False",
          "True"
        ],
        Placeholder: [
          "True",
          "False"
        ]
      },
      sizes: {
        "2xl": {
          widths: [
            64
          ],
          heights: [
            64
          ]
        },
        xl: {
          widths: [
            56
          ],
          heights: [
            56
          ]
        },
        lg: {
          widths: [
            48
          ],
          heights: [
            48
          ]
        },
        md: {
          widths: [
            40
          ],
          heights: [
            40
          ]
        },
        sm: {
          widths: [
            32
          ],
          heights: [
            32
          ]
        },
        xs: {
          widths: [
            24
          ],
          heights: [
            24
          ]
        },
        "2xs": {
          widths: [
            20
          ],
          heights: [
            20
          ]
        }
      }
    },
    "Avatar group stacked": {
      count: 30,
      options: {
        Size: [
          "lg",
          "md",
          "sm"
        ],
        Numbers: [
          "9",
          "10",
          "8",
          "7",
          "6",
          "5",
          "4",
          "3",
          "2",
          "1"
        ]
      },
      sizes: {
        lg: {
          widths: [
            328,
            360,
            296,
            264,
            232,
            200,
            168,
            136,
            104,
            72
          ],
          heights: [
            40
          ]
        },
        md: {
          widths: [
            292,
            266,
            240,
            214,
            188,
            162,
            136,
            110,
            84,
            58
          ],
          heights: [
            32
          ]
        },
        sm: {
          widths: [
            224,
            204,
            184,
            164,
            144,
            124,
            104,
            84,
            64,
            44
          ],
          heights: [
            24
          ]
        }
      }
    }
  },
  Checkbox: {
    Checkbox: {
      count: 40,
      options: {
        Label: [
          "True",
          "False"
        ],
        Left: [
          "False",
          "True"
        ],
        Right: [
          "True",
          "False"
        ],
        Checked: [
          "True",
          "False"
        ],
        "Help text": [
          "False",
          "True"
        ],
        State: [
          "Focused",
          "Hover",
          "Default",
          "Disabled"
        ]
      },
      sizes: {}
    }
  },
  Menu: {
    "_Base menu item": {
      count: 5,
      options: {
        Critical: [
          "False",
          "True"
        ],
        State: [
          "Default",
          "Hover",
          "Disabled"
        ]
      },
      sizes: {}
    },
    "_Base menu heading": {
      count: 5,
      options: {
        Avatar: [
          "True",
          "False"
        ],
        "Only text": [
          "False",
          "True"
        ],
        "Section heading": [
          "False",
          "True"
        ],
        "Supporting text": [
          "False",
          "True"
        ]
      },
      sizes: {}
    },
    "_Base menu section": {
      count: 12,
      options: {
        "Number of items": [
          "1",
          "2",
          "3",
          "4",
          "5",
          "6",
          "7",
          "8",
          "9",
          "10",
          "11",
          "12"
        ]
      },
      sizes: {}
    },
    "_Base menu separator": {
      count: 1,
      options: {},
      sizes: {}
    },
    Menu: {
      count: 6,
      options: {
        "Number of sections": [
          "Default",
          "Variant2",
          "Number of sections3",
          "Number of sections4",
          "Number of sections5",
          "Number of sections6"
        ]
      },
      sizes: {}
    }
  },
  Dropdown: {
    Dropdown: {
      count: 6,
      options: {
        Type: [
          "Button",
          "Icon button",
          "Avatar"
        ],
        Open: [
          "True",
          "False"
        ]
      },
      sizes: {}
    }
  },
  "Text input": {
    "_Base text input": {
      count: 112,
      options: {
        Variants: [
          "Left select",
          "Website",
          "Datepicker",
          "Right select",
          "Share link",
          "Password",
          "Custom"
        ],
        Critical: [
          "False",
          "True"
        ],
        Filled: [
          "False",
          "True"
        ],
        State: [
          "Default",
          "Hover",
          "Focused",
          "Disabled"
        ]
      },
      sizes: {}
    },
    "Text input": {
      count: 36,
      options: {
        Variants: [
          "Custom",
          "Email",
          "Password",
          "Share link",
          "Yourdomain",
          "Website",
          "Date",
          "Amount",
          "Price"
        ],
        Filled: [
          "False",
          "True"
        ],
        "Error message": [
          "False",
          "True"
        ],
        Disabled: [
          "False",
          "True"
        ]
      },
      sizes: {}
    }
  },
  "Text area": {
    "_Base text area": {
      count: 16,
      options: {
        Filled: [
          "False",
          "True"
        ],
        State: [
          "Focused",
          "Hover",
          "Disabled",
          "Default"
        ],
        Critical: [
          "False",
          "True"
        ]
      },
      sizes: {}
    },
    "Text area": {
      count: 4,
      options: {
        Filled: [
          "False",
          "True"
        ],
        "Error message": [
          "False",
          "True"
        ],
        Disabled: [
          "False",
          "True"
        ]
      },
      sizes: {}
    }
  },
  Select: {
    "_Base select trigger": {
      count: 16,
      options: {
        State: [
          "Default",
          "Hover",
          "Focused",
          "Disabled"
        ],
        "Full width": [
          "False",
          "True"
        ],
        Selected: [
          "False",
          "True"
        ]
      },
      sizes: {}
    },
    "_Base select menu item": {
      count: 4,
      options: {
        State: [
          "Default",
          "Hover"
        ],
        Selected: [
          "False",
          "True"
        ]
      },
      sizes: {}
    },
    "_Base select menu": {
      count: 9,
      options: {
        "Number of items": [
          "10",
          "9",
          "8",
          "7",
          "6",
          "5",
          "4",
          "3",
          "2"
        ]
      },
      sizes: {}
    },
    Select: {
      count: 9,
      options: {
        Type: [
          "Custom",
          "Language",
          "Assigned"
        ],
        Open: [
          "False",
          "True"
        ],
        Disabled: [
          "False",
          "True"
        ]
      },
      sizes: {}
    }
  },
  "Progress bar": {
    "Progress bar": {
      count: 44,
      options: {
        "Tooltip top": [
          "True",
          "False"
        ],
        "Tooltip bottom": [
          "False",
          "True"
        ],
        Label: [
          "False",
          "True"
        ],
        Percent: [
          "0%",
          "40%",
          "20%",
          "60%",
          "80%",
          "10%",
          "50%",
          "30%",
          "70%",
          "90%",
          "100%"
        ]
      },
      sizes: {}
    }
  },
  Tag: {
    Tag: {
      count: 324,
      options: {
        Color: [
          "Gray",
          "Brand",
          "Info",
          "Warning",
          "Critical",
          "Success"
        ],
        Size: [
          "lg",
          "md",
          "sm"
        ],
        Selected: [
          "False",
          "True"
        ],
        Icon: [
          "True",
          "False"
        ],
        Avatar: [
          "False",
          "True"
        ],
        Removable: [
          "True",
          "False"
        ],
        Borderless: [
          "False",
          "True"
        ]
      },
      sizes: {
        lg: {
          widths: [
            94,
            92,
            76,
            78,
            60
          ],
          heights: [
            28
          ]
        },
        md: {
          widths: [
            86,
            84,
            70,
            72,
            56
          ],
          heights: [
            24
          ]
        },
        sm: {
          widths: [
            80,
            78,
            64,
            68,
            66,
            52
          ],
          heights: [
            20
          ]
        }
      }
    },
    "_Base tag remove button": {
      count: 84,
      options: {
        Color: [
          "Gray",
          "Brand",
          "Info",
          "Warning",
          "Critical",
          "Success",
          "On color"
        ],
        Size: [
          "lg",
          "md",
          "sm"
        ],
        State: [
          "Default",
          "Hover",
          "Disabled",
          "Pressed"
        ]
      },
      sizes: {
        lg: {
          widths: [
            28
          ],
          heights: [
            28
          ]
        },
        md: {
          widths: [
            24
          ],
          heights: [
            24
          ]
        },
        sm: {
          widths: [
            20
          ],
          heights: [
            20
          ]
        }
      }
    }
  },
  Tooltip: {
    "_Base tooltip tail anchor": {
      count: 2,
      options: {
        Orientation: [
          "Horizontal",
          "Vertical"
        ]
      },
      sizes: {}
    },
    Tooltip: {
      count: 16,
      options: {
        Position: [
          "Bottom left",
          "Bottom center",
          "Bottom right",
          "Top left",
          "Top center",
          "Top right",
          "Left center",
          "Right center"
        ],
        "Body text": [
          "True",
          "False"
        ]
      },
      sizes: {}
    },
    "_Base tooltip trigger": {
      count: 3,
      options: {
        State: [
          "Default",
          "Hover",
          "Disabled"
        ]
      },
      sizes: {}
    },
    "Tooltip with trigger": {
      count: 32,
      options: {
        Positions: [
          "Top center",
          "Top right",
          "Top left",
          "Bottom center",
          "Bottom right",
          "Bottom left",
          "Left",
          "Right"
        ],
        Open: [
          "True",
          "False"
        ],
        "Rich text": [
          "False",
          "True"
        ]
      },
      sizes: {}
    }
  },
  Tabs: {
    "_Base tab button": {
      count: 20,
      options: {
        Type: [
          "Ghost",
          "Underline gray",
          "Underline brand",
          "Secondary button"
        ],
        State: [
          "Default",
          "Hover",
          "Pressed",
          "Focused"
        ],
        Active: [
          "False",
          "True"
        ]
      },
      sizes: {}
    },
    Tab: {
      count: 8,
      options: {
        Type: [
          "Borderless",
          "Underline gray",
          "Underline brand",
          "Secondary button"
        ],
        "Full width": [
          "False",
          "True"
        ]
      },
      sizes: {}
    }
  },
  Alert: {
    Alert: {
      count: 24,
      options: {
        Color: [
          "Gray",
          "Brand",
          "Info",
          "Warning",
          "Success",
          "Critical"
        ],
        Type: [
          "Expanded"
        ],
        Borderless: [
          "False",
          "True"
        ],
        "With description": [
          "True",
          "False"
        ]
      },
      sizes: {}
    },
    "_Base alert close button": {
      count: 28,
      options: {
        Color: [
          "Gray",
          "On color",
          "Brand",
          "Info",
          "Warning",
          "Critical",
          "Success"
        ],
        State: [
          "Default",
          "Hover",
          "Pressed",
          "Disabled"
        ]
      },
      sizes: {}
    }
  },
  Accordion: {
    Accordion: {
      count: 6,
      options: {
        Underline: [
          "False",
          "True"
        ],
        Borderless: [
          "False",
          "True"
        ],
        Open: [
          "False",
          "True"
        ]
      },
      sizes: {}
    }
  },
  Breadcrumb: {
    "_Base breadcrumb item": {
      count: 12,
      options: {
        Link: [
          "True",
          "False"
        ],
        "Current page": [
          "False",
          "True"
        ],
        Separator: [
          "False",
          "True"
        ],
        Icon: [
          "False",
          "True"
        ],
        State: [
          "Default",
          "Hover",
          "Focused"
        ]
      },
      sizes: {}
    },
    Breadcrumb: {
      count: 3,
      options: {
        Padding: [
          "False",
          "True"
        ],
        Borderless: [
          "False",
          "True"
        ]
      },
      sizes: {}
    }
  },
  Datepicker: {
    "_Base date picker cell": {
      count: 42,
      options: {
        Type: [
          "Active",
          "Inactive",
          "Today"
        ],
        State: [
          "Default",
          "Hover",
          "Disabled"
        ],
        Position: [
          "Left",
          "Right",
          "Middle",
          "None"
        ],
        Dot: [
          "False",
          "True"
        ]
      },
      sizes: {}
    },
    "_Base date picker heading": {
      count: 2,
      options: {
        State: [
          "Default",
          "Disabled"
        ]
      },
      sizes: {}
    },
    "_Base date picker day of week": {
      count: 3,
      options: {
        State: [
          "Default",
          "Hover",
          "Disabled"
        ]
      },
      sizes: {}
    },
    "_Base date picker cell button": {
      count: 6,
      options: {
        State: [
          "Active",
          "Default",
          "Hover"
        ],
        Current: [
          "False",
          "True"
        ]
      },
      sizes: {}
    },
    "Date picker menu": {
      count: 4,
      options: {
        Breakpoint: [
          "Desktop",
          "Mobile"
        ],
        Range: [
          "True",
          "False"
        ],
        Single: [
          "False",
          "True"
        ]
      },
      sizes: {}
    },
    "Date picker trigger": {
      count: 8,
      options: {
        Button: [
          "True",
          "False"
        ],
        "Text input": [
          "False",
          "True"
        ],
        Open: [
          "False",
          "True"
        ],
        Breakpoint: [
          "Desktop",
          "Mobile"
        ]
      },
      sizes: {}
    }
  },
  Divider: {
    Divider: {
      count: 10,
      options: {
        Breakpoint: [
          "Desktop",
          "Mobile"
        ],
        Type: [
          "With label",
          "With icon",
          "With title",
          "With label left",
          "With title left"
        ]
      },
      sizes: {}
    }
  },
  Pagination: {
    "_Base pagination number link": {
      count: 8,
      options: {
        State: [
          "Default",
          "Hover",
          "Pressed",
          "Disabled"
        ],
        Current: [
          "False",
          "True"
        ]
      },
      sizes: {}
    },
    "_Base pagination step link": {
      count: 8,
      options: {
        State: [
          "Pressed",
          "Disabled",
          "Default",
          "Hover"
        ],
        "Only icon": [
          "True",
          "False"
        ]
      },
      sizes: {}
    },
    Pagination: {
      count: 2,
      options: {
        Breakpoint: [
          "Desktop",
          "Mobile"
        ]
      },
      sizes: {}
    }
  },
  Step: {
    "_Base circle step": {
      count: 18,
      options: {
        Size: [
          "lg",
          "md",
          "sm"
        ],
        State: [
          "Default",
          "Hover"
        ],
        Active: [
          "False",
          "True"
        ],
        Complete: [
          "True",
          "False"
        ]
      },
      sizes: {
        lg: {
          widths: [
            40
          ],
          heights: [
            40
          ]
        },
        md: {
          widths: [
            32
          ],
          heights: [
            32
          ]
        },
        sm: {
          widths: [
            24
          ],
          heights: [
            24
          ]
        }
      }
    },
    "_Base connector": {
      count: 4,
      options: {
        Color: [
          "Primary",
          "Gray"
        ],
        Orientation: [
          "Horizontal",
          "Vertical"
        ]
      },
      sizes: {}
    },
    "_Base step item": {
      count: 36,
      options: {
        Size: [
          "sm",
          "md",
          "lg"
        ],
        Active: [
          "False",
          "True"
        ],
        Complete: [
          "False",
          "True"
        ],
        State: [
          "Default",
          "Hover"
        ],
        Orientation: [
          "Vertical",
          "Horizontal"
        ]
      },
      sizes: {
        sm: {
          widths: [
            264
          ],
          heights: [
            66,
            74
          ]
        },
        md: {
          widths: [
            264
          ],
          heights: [
            84,
            80
          ]
        },
        lg: {
          widths: [
            264
          ],
          heights: [
            96,
            84
          ]
        }
      }
    },
    Step: {
      count: 12,
      options: {
        Size: [
          "sm",
          "md",
          "lg"
        ],
        Orientation: [
          "Vertical",
          "Horizontal"
        ],
        Text: [
          "True",
          "False"
        ]
      },
      sizes: {
        sm: {
          widths: [
            1120,
            344,
            24
          ],
          heights: [
            66,
            24,
            370
          ]
        },
        md: {
          widths: [
            344,
            32,
            1120
          ],
          heights: [
            400,
            84,
            32
          ]
        },
        lg: {
          widths: [
            344,
            40,
            1120
          ],
          heights: [
            420,
            96,
            40
          ]
        }
      }
    }
  },
  "Flyout menu": {
    "_Base flyout menu item": {
      count: 12,
      options: {
        Breakpoint: [
          "Desktop",
          "Mobile"
        ],
        Type: [
          "With icon"
        ],
        State: [
          "Default",
          "Pressed",
          "Hover"
        ],
        Description: [
          "True",
          "False"
        ]
      },
      sizes: {}
    },
    "Flyout menu": {
      count: 6,
      options: {
        Breakpoint: [
          "Desktop",
          "Mobile"
        ],
        "Column 1": [
          "False",
          "True"
        ],
        "Column 2": [
          "False",
          "True"
        ],
        "Column 3": [
          "True",
          "False"
        ]
      },
      sizes: {}
    }
  },
  Navigation: {
    "_Base navigation link": {
      count: 36,
      options: {
        Breakpoint: [
          "Desktop",
          "Tablet",
          "Mobile"
        ],
        Type: [
          "Dropdown",
          "Link"
        ],
        Current: [
          "False",
          "True"
        ],
        State: [
          "Default",
          "Pressed",
          "Hover"
        ]
      },
      sizes: {}
    },
    "_Base menu button": {
      count: 9,
      options: {
        Size: [
          "md",
          "lg",
          "sm"
        ],
        State: [
          "Default",
          "Hover",
          "Pressed"
        ]
      },
      sizes: {
        md: {
          widths: [
            40
          ],
          heights: [
            40
          ]
        },
        lg: {
          widths: [
            48
          ],
          heights: [
            48
          ]
        },
        sm: {
          widths: [
            32
          ],
          heights: [
            32
          ]
        }
      }
    },
    Navigation: {
      count: 5,
      options: {
        Breakpoint: [
          "Desktop",
          "Mobile",
          "Tablet"
        ],
        "Menu open": [
          "False",
          "True"
        ]
      },
      sizes: {}
    }
  },
  "Sidebar navigation": {
    "Sidebar navigation": {
      count: 3,
      options: {
        Breakpoint: [
          "Desktop",
          "Mobile"
        ],
        "Mobile menu": [
          "False",
          "True"
        ]
      },
      sizes: {}
    },
    "_Base sidebar navigation link": {
      count: 18,
      options: {
        Active: [
          "False",
          "True"
        ],
        Padding: [
          "False",
          "True"
        ],
        Color: [
          "True",
          "False"
        ],
        State: [
          "Default",
          "Focus",
          "Hover"
        ]
      },
      sizes: {}
    },
    "_Base sidebar backdrop": {
      count: 1,
      options: {},
      sizes: {}
    },
    "_Base sidebar navigation close button": {
      count: 3,
      options: {
        State: [
          "Focus",
          "Hover",
          "Default"
        ]
      },
      sizes: {}
    }
  },
  "File uploader": {
    "File uploader": {
      count: 10,
      options: {
        Breakpoint: [
          "Desktop",
          "Mobile"
        ],
        State: [
          "Default",
          "Disabled",
          "Hover",
          "Active",
          "Error"
        ]
      },
      sizes: {}
    },
    "File progress card": {
      count: 6,
      options: {
        Complete: [
          "False",
          "True"
        ],
        Failed: [
          "False",
          "True"
        ],
        State: [
          "Default",
          "Hover"
        ]
      },
      sizes: {}
    }
  },
  Table: {
    "_Base table header": {
      count: 2,
      options: {
        State: [
          "Default",
          "Hover"
        ]
      },
      sizes: {}
    },
    "_Base table cell": {
      count: 24,
      options: {
        Type: [
          "Heading",
          "Badge",
          "With description",
          "Text",
          "left icon",
          "Checkbox"
        ],
        State: [
          "Default",
          "Hover"
        ],
        Striped: [
          "False",
          "True"
        ]
      },
      sizes: {}
    },
    Table: {
      count: 2,
      options: {
        Striped: [
          "False",
          "True"
        ]
      },
      sizes: {}
    }
  },
  Modal: {
    Modal: {
      count: 12,
      options: {
        Breakpoint: [
          "Desktop",
          "Mobile"
        ],
        "Deactivate account": [
          "True",
          "False"
        ],
        Success: [
          "False",
          "True"
        ],
        Warning: [
          "False",
          "True"
        ],
        Type: [
          "Simple",
          "Left-align"
        ]
      },
      sizes: {}
    }
  },
  Banner: {
    Banner: {
      count: 4,
      options: {
        Breakpoint: [
          "Desktop",
          "Mobile"
        ],
        "Full width": [
          "False",
          "True"
        ]
      },
      sizes: {}
    }
  },
  Rating: {
    "Rating icons": {
      count: 5,
      options: {
        Type: [
          "Star"
        ],
        Fill: [
          "100%",
          "50%",
          "75%",
          "25%",
          "0%"
        ]
      },
      sizes: {}
    },
    "Rating group": {
      count: 10,
      options: {
        Rating: [
          "5",
          "4.5",
          "4",
          "3.5",
          "3",
          "2.5",
          "2",
          "1.5",
          "1",
          "0"
        ]
      },
      sizes: {}
    }
  },
  Radio: {
    Radio: {
      count: 40,
      options: {
        Label: [
          "True",
          "False"
        ],
        Left: [
          "False",
          "True"
        ],
        Right: [
          "True",
          "False"
        ],
        Checked: [
          "True",
          "False"
        ],
        "Help text": [
          "False",
          "True"
        ],
        State: [
          "Focused",
          "Disabled",
          "Hover",
          "Default"
        ]
      },
      sizes: {}
    }
  },
  Toggle: {
    Toggle: {
      count: 120,
      options: {
        Type: [
          "Simple",
          "With icon",
          "With text"
        ],
        Label: [
          "False",
          "True"
        ],
        Left: [
          "False",
          "True"
        ],
        Right: [
          "False",
          "True"
        ],
        "On & Off": [
          "True",
          "False"
        ],
        "Help text": [
          "False",
          "True"
        ],
        State: [
          "Focused",
          "Hover",
          "Default",
          "Disabled"
        ]
      },
      sizes: {}
    }
  },
  "Inline text": {
    "Inline text": {
      count: 4,
      options: {
        "Error message": [
          "False",
          "True"
        ],
        Disabled: [
          "False",
          "True"
        ]
      },
      sizes: {}
    },
    "Inline label": {
      count: 2,
      options: {
        Disabled: [
          "False",
          "True"
        ]
      },
      sizes: {}
    }
  },
  Toast: {
    Toast: {
      count: 4,
      options: {
        Breakpoint: [
          "Desktop",
          "Mobile"
        ],
        Type: [
          "Left action",
          "Simple"
        ]
      },
      sizes: {}
    }
  }
};

// src/tag-layout.json
var layouts = {
  "lg/icon/true": {
    height: 28,
    paddingLeft: 8,
    paddingRight: 0,
    paddingTop: 4,
    paddingBottom: 4,
    gap: 6,
    leadingSize: 16,
    removeSize: 28,
    fontSize: 14,
    lineHeight: 20,
    weight: 500,
    sourceWidth: 94,
    sourceLabel: "Label",
    labelWidth: 36
  },
  "md/icon/true": {
    height: 24,
    paddingLeft: 6,
    paddingRight: 0,
    paddingTop: 2,
    paddingBottom: 2,
    gap: 4,
    leadingSize: 16,
    removeSize: 24,
    fontSize: 14,
    lineHeight: 20,
    weight: 500,
    sourceWidth: 86,
    sourceLabel: "Label",
    labelWidth: 36
  },
  "sm/icon/true": {
    height: 20,
    paddingLeft: 4,
    paddingRight: 0,
    paddingTop: 0,
    paddingBottom: 0,
    gap: 4,
    leadingSize: 16,
    removeSize: 20,
    fontSize: 14,
    lineHeight: 20,
    weight: 500,
    sourceWidth: 80,
    sourceLabel: "Label",
    labelWidth: 36
  },
  "lg/avatar/true": {
    height: 28,
    paddingLeft: 6,
    paddingRight: 0,
    paddingTop: 4,
    paddingBottom: 4,
    gap: 6,
    leadingSize: 16,
    removeSize: 28,
    fontSize: 14,
    lineHeight: 20,
    weight: 500,
    sourceWidth: 92,
    sourceLabel: "Label",
    labelWidth: 36
  },
  "md/avatar/true": {
    height: 24,
    paddingLeft: 4,
    paddingRight: 0,
    paddingTop: 2,
    paddingBottom: 2,
    gap: 4,
    leadingSize: 16,
    removeSize: 24,
    fontSize: 14,
    lineHeight: 20,
    weight: 500,
    sourceWidth: 84,
    sourceLabel: "Label",
    labelWidth: 36
  },
  "sm/avatar/true": {
    height: 20,
    paddingLeft: 2,
    paddingRight: 0,
    paddingTop: 0,
    paddingBottom: 0,
    gap: 4,
    leadingSize: 16,
    removeSize: 20,
    fontSize: 14,
    lineHeight: 20,
    weight: 500,
    sourceWidth: 78,
    sourceLabel: "Label",
    labelWidth: 36
  },
  "lg/none/true": {
    height: 28,
    paddingLeft: 12,
    paddingRight: 0,
    paddingTop: 4,
    paddingBottom: 4,
    gap: 6,
    leadingSize: 0,
    removeSize: 28,
    fontSize: 14,
    lineHeight: 20,
    weight: 500,
    sourceWidth: 76,
    sourceLabel: "Label",
    labelWidth: 36
  },
  "md/none/true": {
    height: 24,
    paddingLeft: 10,
    paddingRight: 0,
    paddingTop: 2,
    paddingBottom: 2,
    gap: 4,
    leadingSize: 0,
    removeSize: 24,
    fontSize: 14,
    lineHeight: 20,
    weight: 500,
    sourceWidth: 70,
    sourceLabel: "Label",
    labelWidth: 36
  },
  "sm/none/true": {
    height: 20,
    paddingLeft: 8,
    paddingRight: 0,
    paddingTop: 0,
    paddingBottom: 0,
    gap: 4,
    leadingSize: 0,
    removeSize: 20,
    fontSize: 14,
    lineHeight: 20,
    weight: 500,
    sourceWidth: 64,
    sourceLabel: "Label",
    labelWidth: 36
  },
  "lg/icon/false": {
    height: 28,
    paddingLeft: 8,
    paddingRight: 12,
    paddingTop: 4,
    paddingBottom: 4,
    gap: 6,
    leadingSize: 16,
    removeSize: 0,
    fontSize: 14,
    lineHeight: 20,
    weight: 500,
    sourceWidth: 78,
    sourceLabel: "Label",
    labelWidth: 36
  },
  "lg/avatar/false": {
    height: 28,
    paddingLeft: 6,
    paddingRight: 12,
    paddingTop: 4,
    paddingBottom: 4,
    gap: 6,
    leadingSize: 16,
    removeSize: 0,
    fontSize: 14,
    lineHeight: 20,
    weight: 500,
    sourceWidth: 76,
    sourceLabel: "Label",
    labelWidth: 36
  },
  "lg/none/false": {
    height: 28,
    paddingLeft: 12,
    paddingRight: 12,
    paddingTop: 4,
    paddingBottom: 4,
    gap: 6,
    leadingSize: 0,
    removeSize: 0,
    fontSize: 14,
    lineHeight: 20,
    weight: 500,
    sourceWidth: 60,
    sourceLabel: "Label",
    labelWidth: 36
  },
  "md/icon/false": {
    height: 24,
    paddingLeft: 6,
    paddingRight: 10,
    paddingTop: 2,
    paddingBottom: 2,
    gap: 4,
    leadingSize: 16,
    removeSize: 0,
    fontSize: 14,
    lineHeight: 20,
    weight: 500,
    sourceWidth: 72,
    sourceLabel: "Label",
    labelWidth: 36
  },
  "md/avatar/false": {
    height: 24,
    paddingLeft: 4,
    paddingRight: 10,
    paddingTop: 2,
    paddingBottom: 2,
    gap: 4,
    leadingSize: 16,
    removeSize: 0,
    fontSize: 14,
    lineHeight: 20,
    weight: 500,
    sourceWidth: 70,
    sourceLabel: "Label",
    labelWidth: 36
  },
  "md/none/false": {
    height: 24,
    paddingLeft: 10,
    paddingRight: 10,
    paddingTop: 2,
    paddingBottom: 2,
    gap: 4,
    leadingSize: 0,
    removeSize: 0,
    fontSize: 14,
    lineHeight: 20,
    weight: 500,
    sourceWidth: 56,
    sourceLabel: "Label",
    labelWidth: 36
  },
  "sm/icon/false": {
    height: 20,
    paddingLeft: 4,
    paddingRight: 8,
    paddingTop: 0,
    paddingBottom: 0,
    gap: 4,
    leadingSize: 16,
    removeSize: 0,
    fontSize: 14,
    lineHeight: 20,
    weight: 500,
    sourceWidth: 68,
    sourceLabel: "Label",
    labelWidth: 36
  },
  "sm/avatar/false": {
    height: 20,
    paddingLeft: 2,
    paddingRight: 8,
    paddingTop: 0,
    paddingBottom: 0,
    gap: 4,
    leadingSize: 16,
    removeSize: 0,
    fontSize: 14,
    lineHeight: 20,
    weight: 500,
    sourceWidth: 66,
    sourceLabel: "Label",
    labelWidth: 36
  },
  "sm/none/false": {
    height: 20,
    paddingLeft: 8,
    paddingRight: 8,
    paddingTop: 0,
    paddingBottom: 0,
    gap: 4,
    leadingSize: 0,
    removeSize: 0,
    fontSize: 14,
    lineHeight: 20,
    weight: 500,
    sourceWidth: 52,
    sourceLabel: "Label",
    labelWidth: 36
  }
};
var removeIcon = {
  viewBox: "0 0 16 16",
  transform: "translate(4 4)",
  path: "M1.28 0.22 C0.987 -0.073 0.513 -0.073 0.22 0.22 C-0.073 0.513 -0.073 0.987 0.22 1.28 L2.939 4 L0.22 6.72 C-0.073 7.013 -0.073 7.487 0.22 7.78 C0.513 8.073 0.987 8.073 1.28 7.78 L4 5.061 L6.72 7.78 C7.013 8.073 7.487 8.073 7.78 7.78 C8.073 7.487 8.073 7.013 7.78 6.72 L5.061 4 L7.78 1.28 C8.073 0.987 8.073 0.513 7.78 0.22 C7.487 -0.073 7.013 -0.073 6.72 0.22 L4 2.939 L1.28 0.22 Z"
};

// src/navigation-details.json
var shapes = {
  close: {
    viewBox: "0 0 16 16",
    transform: "translate(4 4)",
    paths: [
      {
        d: "M1.28 0.22 C0.987 -0.073 0.513 -0.073 0.22 0.22 C-0.073 0.513 -0.073 0.987 0.22 1.28 L2.939 4 L0.22 6.72 C-0.073 7.013 -0.073 7.487 0.22 7.78 C0.513 8.073 0.987 8.073 1.28 7.78 L4 5.061 L6.72 7.78 C7.013 8.073 7.487 8.073 7.78 7.78 C8.073 7.487 8.073 7.013 7.78 6.72 L5.061 4 L7.78 1.28 C8.073 0.987 8.073 0.513 7.78 0.22 C7.487 -0.073 7.013 -0.073 6.72 0.22 L4 2.939 L1.28 0.22 Z",
        fillRule: "nonzero"
      }
    ]
  },
  home: {
    viewBox: "0 0 24 24",
    transform: "translate(1.5 2.1213226318359375)",
    paths: [
      {
        d: "M9.97 1.72 C10.263 1.427 10.737 1.427 11.03 1.72 L19.72 10.409 C20.013 10.702 20.487 10.702 20.78 10.409 C21.073 10.116 21.073 9.641 20.78 9.348 L12.091 0.659 C11.212 -0.22 9.788 -0.22 8.909 0.659 L0.22 9.348 C-0.073 9.641 -0.073 10.116 0.22 10.409 C0.513 10.702 0.987 10.702 1.28 10.409 L9.97 1.72 Z",
        fillRule: "nonzero"
      },
      {
        d: "M10.5 3.311 L18.659 11.47 C18.689 11.499 18.719 11.528 18.75 11.556 L18.75 17.754 C18.75 18.789 17.911 19.629 16.875 19.629 L13.5 19.629 C13.086 19.629 12.75 19.293 12.75 18.879 L12.75 14.379 C12.75 13.964 12.414 13.629 12 13.629 L9 13.629 C8.586 13.629 8.25 13.964 8.25 14.379 L8.25 18.879 C8.25 19.293 7.914 19.629 7.5 19.629 L4.125 19.629 C3.089 19.629 2.25 18.789 2.25 17.754 L2.25 11.556 C2.281 11.528 2.311 11.499 2.341 11.47 L10.5 3.311 Z",
        fillRule: "nonzero"
      }
    ]
  },
  slash: {
    viewBox: "0 0 20 20",
    transform: "translate(5.83145809173584 1.6647915840148926)",
    paths: [
      {
        d: "M7.841 0.072 C8.262 0.259 8.452 0.753 8.265 1.174 L1.598 16.174 C1.411 16.596 0.917 16.786 0.496 16.598 C0.075 16.411 -0.115 15.917 0.072 15.496 L6.739 0.496 C6.926 0.075 7.42 -0.115 7.841 0.072 Z",
        fillRule: "evenodd"
      }
    ]
  },
  check: {
    viewBox: "0 0 16 16",
    transform: "translate(3.25 3.24992036819458)",
    paths: [
      {
        d: "M9.166 0.126 C9.511 0.356 9.604 0.821 9.374 1.166 L4.374 8.666 C4.249 8.853 4.048 8.974 3.824 8.996 C3.6 9.019 3.379 8.939 3.22 8.78 L0.22 5.78 C-0.073 5.488 -0.073 5.013 0.22 4.72 C0.513 4.427 0.987 4.427 1.28 4.72 L3.633 7.073 L8.126 0.334 C8.356 -0.011 8.821 -0.104 9.166 0.126 Z",
        fillRule: "evenodd"
      }
    ]
  }
};
var stepLayouts = {
  "sm/vertical/true": {
    width: 1120,
    height: 66,
    itemWidth: 224,
    itemHeight: 66,
    circle: 24,
    padding: [
      0,
      16,
      0,
      16
    ],
    gap: 8,
    connector: {
      x: 111.45365905761719,
      y: 11,
      width: 896,
      height: 2,
      segment: {
        x: 224,
        y: 2
      }
    }
  },
  "sm/vertical/false": {
    width: 1120,
    height: 24,
    itemWidth: 224,
    itemHeight: 24,
    circle: 24,
    padding: [
      0,
      0,
      0,
      0
    ],
    gap: 0,
    connector: {
      x: 111.45365905761719,
      y: 11,
      width: 896,
      height: 2,
      segment: {
        x: 224,
        y: 2
      }
    }
  },
  "sm/horizontal/true": {
    width: 344,
    height: 370,
    itemWidth: 344,
    itemHeight: 74,
    circle: 24,
    padding: [
      20,
      0,
      20,
      0
    ],
    gap: 12,
    connector: {
      x: 11,
      y: 32,
      width: 2,
      height: 297,
      segment: {
        x: 2,
        y: 74.25
      }
    }
  },
  "sm/horizontal/false": {
    width: 24,
    height: 370,
    itemWidth: 24,
    itemHeight: 74,
    circle: 24,
    padding: [
      20,
      0,
      20,
      0
    ],
    gap: 0,
    connector: {
      x: 11,
      y: 32,
      width: 2,
      height: 297,
      segment: {
        x: 2,
        y: 74.25
      }
    }
  },
  "md/horizontal/true": {
    width: 344,
    height: 400,
    itemWidth: 344,
    itemHeight: 80,
    circle: 32,
    padding: [
      20,
      0,
      20,
      0
    ],
    gap: 16,
    connector: {
      x: 15,
      y: 32,
      width: 2,
      height: 321,
      segment: {
        x: 2,
        y: 80.25
      }
    }
  },
  "md/horizontal/false": {
    width: 32,
    height: 400,
    itemWidth: 32,
    itemHeight: 80,
    circle: 32,
    padding: [
      20,
      0,
      20,
      0
    ],
    gap: 0,
    connector: {
      x: 15,
      y: 36,
      width: 2,
      height: 317,
      segment: {
        x: 2,
        y: 79.25
      }
    }
  },
  "lg/horizontal/true": {
    width: 344,
    height: 420,
    itemWidth: 344,
    itemHeight: 84,
    circle: 40,
    padding: [
      20,
      0,
      20,
      0
    ],
    gap: 16,
    connector: {
      x: 19,
      y: 32,
      width: 2,
      height: 337,
      segment: {
        x: 2,
        y: 84.25
      }
    }
  },
  "lg/horizontal/false": {
    width: 40,
    height: 420,
    itemWidth: 40,
    itemHeight: 84,
    circle: 40,
    padding: [
      20,
      0,
      20,
      0
    ],
    gap: 0,
    connector: {
      x: 19,
      y: 32,
      width: 2,
      height: 337,
      segment: {
        x: 2,
        y: 84.25
      }
    }
  },
  "md/vertical/true": {
    width: 1120,
    height: 84,
    itemWidth: 224,
    itemHeight: 84,
    circle: 32,
    padding: [
      0,
      16,
      0,
      16
    ],
    gap: 12,
    connector: {
      x: 112,
      y: 15,
      width: 896,
      height: 2,
      segment: {
        x: 224,
        y: 2
      }
    }
  },
  "md/vertical/false": {
    width: 1120,
    height: 32,
    itemWidth: 224,
    itemHeight: 32,
    circle: 32,
    padding: [
      0,
      0,
      0,
      0
    ],
    gap: 0,
    connector: {
      x: 112,
      y: 15,
      width: 896,
      height: 2,
      segment: {
        x: 224,
        y: 2
      }
    }
  },
  "lg/vertical/true": {
    width: 1120,
    height: 96,
    itemWidth: 224,
    itemHeight: 96,
    circle: 40,
    padding: [
      0,
      16,
      0,
      16
    ],
    gap: 12,
    connector: {
      x: 112,
      y: 19,
      width: 896,
      height: 2,
      segment: {
        x: 224,
        y: 2
      }
    }
  },
  "lg/vertical/false": {
    width: 1120,
    height: 40,
    itemWidth: 224,
    itemHeight: 40,
    circle: 40,
    padding: [
      0,
      0,
      0,
      0
    ],
    gap: 0,
    connector: {
      x: 112,
      y: 19,
      width: 896,
      height: 2,
      segment: {
        x: 224,
        y: 2
      }
    }
  }
};
var toastLayouts = {
  "left-action/desktop": {
    width: 640,
    height: 76,
    padding: [
      16,
      16,
      16,
      16
    ],
    gap: 16,
    actions: {
      width: 194,
      height: 32,
      gap: 12
    }
  },
  "left-action/mobile": {
    width: 344,
    height: 144,
    padding: [
      16,
      16,
      16,
      16
    ],
    gap: 16,
    actions: {
      width: 194,
      height: 32,
      gap: 12
    }
  },
  "simple/desktop": {
    width: 640,
    height: 52,
    padding: [
      16,
      16,
      16,
      16
    ],
    gap: 16,
    actions: {
      width: 72,
      height: 20,
      gap: 16
    }
  },
  "simple/mobile": {
    width: 344,
    height: 52,
    padding: [
      16,
      16,
      16,
      16
    ],
    gap: 16,
    actions: {
      width: 72,
      height: 20,
      gap: 16
    }
  }
};

// src/extended-details.json
var extended_details_default = {
  shapes: {
    "tooltip-horizontal": {
      viewBox: "0 0 32 6",
      transform: "matrix(6.123234262925839e-17 -1 1 6.123234262925839e-17 10 6)",
      paths: [
        {
          d: "M6 12 L6 0 L1.131 4.869 C0.735 5.265 0.537 5.463 0.463 5.691 C0.398 5.892 0.398 6.108 0.463 6.309 C0.537 6.537 0.735 6.735 1.131 7.131 L6 12 Z",
          fillRule: "nonzero"
        }
      ]
    },
    "tooltip-vertical": {
      viewBox: "0 0 6 32",
      transform: "matrix(1 2.6718908186452923e-24 -2.6718908186452923e-24 1 0 10)",
      paths: [
        {
          d: "M6 12 L6 0 L1.131 4.869 C0.735 5.265 0.537 5.463 0.463 5.691 C0.398 5.892 0.398 6.108 0.463 6.309 C0.537 6.537 0.735 6.735 1.131 7.131 L6 12 Z",
          fillRule: "nonzero"
        }
      ]
    },
    "tooltip-trigger": {
      viewBox: "0 0 20 20",
      transform: "matrix(1 0 0 1 2 2)",
      paths: [
        {
          d: "M16 8 C16 12.418 12.418 16 8 16 C3.582 16 0 12.418 0 8 C0 3.582 3.582 0 8 0 C12.418 0 16 3.582 16 8 Z M9 4 C9 4.552 8.552 5 8 5 C7.448 5 7 4.552 7 4 C7 3.448 7.448 3 8 3 C8.552 3 9 3.448 9 4 Z M7 7 C6.586 7 6.25 7.336 6.25 7.75 C6.25 8.164 6.586 8.5 7 8.5 L7.253 8.5 C7.413 8.5 7.532 8.648 7.497 8.804 L7.038 10.87 C6.795 11.963 7.627 13 8.747 13 L9 13 C9.414 13 9.75 12.664 9.75 12.25 C9.75 11.836 9.414 11.5 9 11.5 L8.747 11.5 C8.587 11.5 8.468 11.352 8.503 11.196 L8.962 9.13 C9.205 8.037 8.373 7 7.253 7 L7 7 Z",
          fillRule: "evenodd"
        }
      ]
    },
    star: {
      viewBox: "0 0 24 24",
      transform: "matrix(1 0 0 1 1.078125 1)",
      paths: [
        {
          d: "M14.289 7.691 L12.252 0.987 C11.85 -0.329 9.992 -0.329 9.604 0.987 L7.553 7.691 L1.385 7.691 C0.041 7.691 -0.513 9.423 0.582 10.199 L5.627 13.8 L3.645 20.186 C3.243 21.474 4.74 22.513 5.807 21.696 L10.921 17.817 L16.035 21.71 C17.103 22.527 18.6 21.488 18.198 20.2 L16.216 13.814 L21.261 10.213 C22.356 9.423 21.801 7.705 20.457 7.705 L14.289 7.705 L14.289 7.691 Z",
          fillRule: "nonzero"
        }
      ]
    },
    hamburger: {
      viewBox: "0 0 16 16",
      transform: "matrix(1 0 0 1 2 4)",
      paths: [
        {
          d: "M0 0.75 C0 0.336 0.336 0 0.75 0 L11.25 0 C11.664 0 12 0.336 12 0.75 C12 1.164 11.664 1.5 11.25 1.5 L0.75 1.5 C0.336 1.5 0 1.164 0 0.75 Z M0 7.25 C0 6.836 0.336 6.5 0.75 6.5 L11.25 6.5 C11.664 6.5 12 6.836 12 7.25 C12 7.664 11.664 8 11.25 8 L0.75 8 C0.336 8 0 7.664 0 7.25 Z",
          fillRule: "evenodd"
        }
      ]
    },
    "verified-2xl": {
      viewBox: "0 0 20 20",
      parts: [
        {
          viewBox: "0 0 20 20",
          transform: "matrix(1 0 0 1 0 0)",
          paths: [
            {
              d: "M9.664 0.329 C9.782 0.214 9.841 0.156 9.908 0.134 C9.968 0.115 10.032 0.115 10.092 0.134 C10.159 0.156 10.218 0.214 10.336 0.329 L12.809 2.751 C12.86 2.801 12.885 2.826 12.915 2.844 C12.941 2.86 12.969 2.872 12.999 2.879 C13.033 2.887 13.068 2.887 13.14 2.888 L16.601 2.924 C16.766 2.926 16.848 2.927 16.911 2.959 C16.967 2.988 17.012 3.033 17.041 3.089 C17.073 3.152 17.074 3.234 17.076 3.399 L17.112 6.86 C17.113 6.932 17.113 6.967 17.121 7.001 C17.128 7.031 17.14 7.059 17.156 7.085 C17.174 7.115 17.199 7.14 17.249 7.191 L19.671 9.664 C19.786 9.782 19.844 9.841 19.866 9.908 C19.885 9.968 19.885 10.032 19.866 10.092 C19.844 10.159 19.786 10.218 19.671 10.336 L17.249 12.809 C17.199 12.86 17.174 12.885 17.156 12.915 C17.14 12.941 17.128 12.969 17.121 12.999 C17.113 13.033 17.113 13.068 17.112 13.14 L17.076 16.601 C17.074 16.766 17.073 16.848 17.041 16.911 C17.012 16.967 16.967 17.012 16.911 17.041 C16.848 17.073 16.766 17.074 16.601 17.076 L13.14 17.112 C13.068 17.113 13.033 17.113 12.999 17.121 C12.969 17.128 12.941 17.14 12.915 17.156 C12.885 17.174 12.86 17.199 12.809 17.249 L10.336 19.671 C10.218 19.786 10.159 19.844 10.092 19.866 C10.032 19.885 9.968 19.885 9.908 19.866 C9.841 19.844 9.782 19.786 9.664 19.671 L7.191 17.249 C7.14 17.199 7.115 17.174 7.085 17.156 C7.059 17.14 7.031 17.128 7.001 17.121 C6.967 17.113 6.932 17.113 6.86 17.112 L3.399 17.076 C3.234 17.074 3.152 17.073 3.089 17.041 C3.033 17.012 2.988 16.967 2.959 16.911 C2.927 16.848 2.926 16.766 2.924 16.601 L2.888 13.14 C2.887 13.068 2.887 13.033 2.879 12.999 C2.872 12.969 2.86 12.941 2.844 12.915 C2.826 12.885 2.801 12.86 2.751 12.809 L0.329 10.336 C0.214 10.218 0.156 10.159 0.134 10.092 C0.115 10.032 0.115 9.968 0.134 9.908 C0.156 9.841 0.214 9.782 0.329 9.664 L2.751 7.191 C2.801 7.14 2.826 7.115 2.844 7.085 C2.86 7.059 2.872 7.031 2.879 7.001 C2.887 6.967 2.887 6.932 2.888 6.86 L2.924 3.399 C2.926 3.234 2.927 3.152 2.959 3.089 C2.988 3.033 3.033 2.988 3.089 2.959 C3.152 2.927 3.234 2.926 3.399 2.924 L6.86 2.888 C6.932 2.887 6.967 2.887 7.001 2.879 C7.031 2.872 7.059 2.86 7.085 2.844 C7.115 2.826 7.14 2.801 7.191 2.751 L9.664 0.329 Z",
              fillRule: "nonzero"
            }
          ],
          fill: "var(--vesper-color-icon-icon-verified)"
        },
        {
          viewBox: "0 0 20 20",
          transform: "matrix(1 0 0 1 5.292893409729004 6.292893409729004)",
          paths: [
            {
              d: "M9.914 1.414 L3.207 8.121 L0 4.914 L1.414 3.5 L3.207 5.293 L8.5 0 L9.914 1.414 Z",
              fillRule: "evenodd"
            }
          ],
          fill: "var(--vesper-color-icon-icon-on-fill)"
        }
      ]
    },
    "verified-xl": {
      viewBox: "0 0 16 16",
      parts: [
        {
          viewBox: "0 0 16 16",
          transform: "matrix(1 0 0 1 0 0)",
          paths: [
            {
              d: "M7.664 0.329 C7.782 0.214 7.841 0.156 7.908 0.134 C7.968 0.115 8.032 0.115 8.092 0.134 C8.159 0.156 8.218 0.214 8.336 0.329 L10.219 2.174 C10.27 2.224 10.296 2.249 10.325 2.267 C10.352 2.283 10.38 2.294 10.41 2.302 C10.443 2.31 10.479 2.31 10.55 2.311 L13.187 2.338 C13.352 2.34 13.434 2.341 13.497 2.373 C13.553 2.402 13.598 2.447 13.627 2.503 C13.659 2.566 13.66 2.648 13.662 2.813 L13.689 5.45 C13.69 5.521 13.69 5.557 13.698 5.59 C13.706 5.62 13.717 5.648 13.733 5.675 C13.751 5.704 13.776 5.73 13.826 5.781 L15.671 7.664 C15.786 7.782 15.844 7.841 15.866 7.908 C15.885 7.968 15.885 8.032 15.866 8.092 C15.844 8.159 15.786 8.218 15.671 8.336 L13.826 10.219 C13.776 10.27 13.751 10.296 13.733 10.325 C13.717 10.352 13.706 10.38 13.698 10.41 C13.69 10.443 13.69 10.479 13.689 10.55 L13.662 13.187 C13.66 13.352 13.659 13.434 13.627 13.497 C13.598 13.553 13.553 13.598 13.497 13.627 C13.434 13.659 13.352 13.66 13.187 13.662 L10.55 13.689 C10.479 13.69 10.443 13.69 10.41 13.698 C10.38 13.706 10.352 13.717 10.325 13.733 C10.296 13.751 10.27 13.776 10.219 13.826 L8.336 15.671 C8.218 15.786 8.159 15.844 8.092 15.866 C8.032 15.885 7.968 15.885 7.908 15.866 C7.841 15.844 7.782 15.786 7.664 15.671 L5.781 13.826 C5.73 13.776 5.704 13.751 5.675 13.733 C5.648 13.717 5.62 13.706 5.59 13.698 C5.557 13.69 5.521 13.69 5.45 13.689 L2.813 13.662 C2.648 13.66 2.566 13.659 2.503 13.627 C2.447 13.598 2.402 13.553 2.373 13.497 C2.341 13.434 2.34 13.352 2.338 13.187 L2.311 10.55 C2.31 10.479 2.31 10.443 2.302 10.41 C2.294 10.38 2.283 10.352 2.267 10.325 C2.249 10.296 2.224 10.27 2.174 10.219 L0.329 8.336 C0.214 8.218 0.156 8.159 0.134 8.092 C0.115 8.032 0.115 7.968 0.134 7.908 C0.156 7.841 0.214 7.782 0.329 7.664 L2.174 5.781 C2.224 5.73 2.249 5.704 2.267 5.675 C2.283 5.648 2.294 5.62 2.302 5.59 C2.31 5.557 2.31 5.521 2.311 5.45 L2.338 2.813 C2.34 2.648 2.341 2.566 2.373 2.503 C2.402 2.447 2.447 2.402 2.503 2.373 C2.566 2.341 2.648 2.34 2.813 2.338 L5.45 2.311 C5.521 2.31 5.557 2.31 5.59 2.302 C5.62 2.294 5.648 2.283 5.675 2.267 C5.704 2.249 5.73 2.224 5.781 2.174 L7.664 0.329 Z",
              fillRule: "nonzero"
            }
          ],
          fill: "var(--vesper-color-icon-icon-verified)"
        },
        {
          viewBox: "0 0 16 16",
          transform: "matrix(1 0 0 1 4.234314918518066 5.0343146324157715)",
          paths: [
            {
              d: "M7.931 1.131 L2.566 6.497 L0 3.931 L1.131 2.8 L2.566 4.234 L6.8 0 L7.931 1.131 Z",
              fillRule: "evenodd"
            }
          ],
          fill: "var(--vesper-color-icon-icon-on-fill)"
        }
      ]
    },
    "verified-lg": {
      viewBox: "0 0 14 14",
      parts: [
        {
          viewBox: "0 0 14 14",
          transform: "matrix(1 0 0 1 0 0)",
          paths: [
            {
              d: "M6.664 0.329 C6.782 0.214 6.841 0.156 6.908 0.134 C6.968 0.115 7.032 0.115 7.092 0.134 C7.159 0.156 7.218 0.214 7.336 0.329 L8.925 1.885 C8.976 1.935 9.001 1.96 9.031 1.978 C9.057 1.994 9.085 2.006 9.115 2.013 C9.149 2.021 9.184 2.022 9.256 2.022 L11.48 2.045 C11.645 2.047 11.727 2.048 11.79 2.08 C11.846 2.109 11.891 2.154 11.92 2.21 C11.952 2.273 11.953 2.355 11.955 2.52 L11.978 4.744 C11.978 4.816 11.979 4.851 11.987 4.885 C11.994 4.915 12.006 4.943 12.022 4.969 C12.04 4.999 12.065 5.024 12.115 5.075 L13.671 6.664 C13.786 6.782 13.844 6.841 13.866 6.908 C13.885 6.968 13.885 7.032 13.866 7.092 C13.844 7.159 13.786 7.218 13.671 7.336 L12.115 8.925 C12.065 8.976 12.04 9.001 12.022 9.031 C12.006 9.057 11.994 9.085 11.987 9.115 C11.979 9.149 11.978 9.184 11.978 9.256 L11.955 11.48 C11.953 11.645 11.952 11.727 11.92 11.79 C11.891 11.846 11.846 11.891 11.79 11.92 C11.727 11.952 11.645 11.953 11.48 11.955 L9.256 11.978 C9.184 11.978 9.149 11.979 9.115 11.987 C9.085 11.994 9.057 12.006 9.031 12.022 C9.001 12.04 8.976 12.065 8.925 12.115 L7.336 13.671 C7.218 13.786 7.159 13.844 7.092 13.866 C7.032 13.885 6.968 13.885 6.908 13.866 C6.841 13.844 6.782 13.786 6.664 13.671 L5.075 12.115 C5.024 12.065 4.999 12.04 4.969 12.022 C4.943 12.006 4.915 11.994 4.885 11.987 C4.851 11.979 4.816 11.978 4.744 11.978 L2.52 11.955 C2.355 11.953 2.273 11.952 2.21 11.92 C2.154 11.891 2.109 11.846 2.08 11.79 C2.048 11.727 2.047 11.645 2.045 11.48 L2.022 9.256 C2.022 9.184 2.021 9.149 2.013 9.115 C2.006 9.085 1.994 9.057 1.978 9.031 C1.96 9.001 1.935 8.976 1.885 8.925 L0.329 7.336 C0.214 7.218 0.156 7.159 0.134 7.092 C0.115 7.032 0.115 6.968 0.134 6.908 C0.156 6.841 0.214 6.782 0.329 6.664 L1.885 5.075 C1.935 5.024 1.96 4.999 1.978 4.969 C1.994 4.943 2.006 4.915 2.013 4.885 C2.021 4.851 2.022 4.816 2.022 4.744 L2.045 2.52 C2.047 2.355 2.048 2.273 2.08 2.21 C2.109 2.154 2.154 2.109 2.21 2.08 C2.273 2.048 2.355 2.047 2.52 2.045 L4.744 2.022 C4.816 2.022 4.851 2.021 4.885 2.013 C4.915 2.006 4.943 1.994 4.969 1.978 C4.999 1.96 5.024 1.935 5.075 1.885 L6.664 0.329 Z",
              fillRule: "nonzero"
            }
          ],
          fill: "var(--vesper-color-icon-icon-verified)"
        },
        {
          viewBox: "0 0 14 14",
          transform: "matrix(1 0 0 1 3.7050256729125977 4.405025482177734)",
          paths: [
            {
              d: "M6.94 0.99 L2.245 5.685 L0 3.44 L0.99 2.45 L2.245 3.705 L5.95 0 L6.94 0.99 Z",
              fillRule: "evenodd"
            }
          ],
          fill: "var(--vesper-color-icon-icon-on-fill)"
        }
      ]
    },
    "verified-md": {
      viewBox: "0 0 12 12",
      parts: [
        {
          viewBox: "0 0 12 12",
          transform: "matrix(1 0 0 1 0 0)",
          paths: [
            {
              d: "M5.664 0.329 C5.782 0.214 5.841 0.156 5.908 0.134 C5.968 0.115 6.032 0.115 6.092 0.134 C6.159 0.156 6.218 0.214 6.336 0.329 L7.63 1.597 C7.681 1.647 7.707 1.671 7.736 1.689 C7.762 1.705 7.791 1.717 7.82 1.724 C7.854 1.733 7.89 1.733 7.961 1.734 L9.773 1.752 C9.937 1.754 10.02 1.755 10.083 1.788 C10.139 1.816 10.184 1.861 10.212 1.917 C10.245 1.98 10.246 2.063 10.248 2.227 L10.266 4.039 C10.267 4.11 10.267 4.146 10.276 4.18 C10.283 4.209 10.295 4.238 10.311 4.264 C10.329 4.293 10.353 4.319 10.403 4.37 L11.671 5.664 C11.786 5.782 11.844 5.841 11.866 5.908 C11.885 5.968 11.885 6.032 11.866 6.092 C11.844 6.159 11.786 6.218 11.671 6.336 L10.403 7.63 C10.353 7.681 10.329 7.707 10.311 7.736 C10.295 7.762 10.283 7.791 10.276 7.82 C10.267 7.854 10.267 7.89 10.266 7.961 L10.248 9.773 C10.246 9.937 10.245 10.02 10.212 10.083 C10.184 10.139 10.139 10.184 10.083 10.212 C10.02 10.245 9.937 10.246 9.773 10.248 L7.961 10.266 C7.89 10.267 7.854 10.267 7.82 10.276 C7.791 10.283 7.762 10.295 7.736 10.311 C7.707 10.329 7.681 10.353 7.63 10.403 L6.336 11.671 C6.218 11.786 6.159 11.844 6.092 11.866 C6.032 11.885 5.968 11.885 5.908 11.866 C5.841 11.844 5.782 11.786 5.664 11.671 L4.37 10.403 C4.319 10.353 4.293 10.329 4.264 10.311 C4.238 10.295 4.209 10.283 4.18 10.276 C4.146 10.267 4.11 10.267 4.039 10.266 L2.227 10.248 C2.063 10.246 1.98 10.245 1.917 10.212 C1.861 10.184 1.816 10.139 1.788 10.083 C1.755 10.02 1.754 9.937 1.752 9.773 L1.734 7.961 C1.733 7.89 1.733 7.854 1.724 7.82 C1.717 7.791 1.705 7.762 1.689 7.736 C1.671 7.707 1.647 7.681 1.597 7.63 L0.329 6.336 C0.214 6.218 0.156 6.159 0.134 6.092 C0.115 6.032 0.115 5.968 0.134 5.908 C0.156 5.841 0.214 5.782 0.329 5.664 L1.597 4.37 C1.647 4.319 1.671 4.293 1.689 4.264 C1.705 4.238 1.717 4.209 1.724 4.18 C1.733 4.146 1.733 4.11 1.734 4.039 L1.752 2.227 C1.754 2.063 1.755 1.98 1.788 1.917 C1.816 1.861 1.861 1.816 1.917 1.788 C1.98 1.755 2.063 1.754 2.227 1.752 L4.039 1.734 C4.11 1.733 4.146 1.733 4.18 1.724 C4.209 1.717 4.238 1.705 4.264 1.689 C4.293 1.671 4.319 1.647 4.37 1.597 L5.664 0.329 Z",
              fillRule: "nonzero"
            }
          ],
          fill: "var(--vesper-color-icon-icon-verified)"
        },
        {
          viewBox: "0 0 12 12",
          transform: "matrix(1 0 0 1 3.17573618888855 3.775736093521118)",
          paths: [
            {
              d: "M5.949 0.849 L1.924 4.873 L0 2.949 L0.849 2.1 L1.924 3.176 L5.1 0 L5.949 0.849 Z",
              fillRule: "evenodd"
            }
          ],
          fill: "var(--vesper-color-icon-icon-on-fill)"
        }
      ]
    },
    "verified-sm": {
      viewBox: "0 0 10 10",
      parts: [
        {
          viewBox: "0 0 10 10",
          transform: "matrix(1 0 0 1 0 0)",
          paths: [
            {
              d: "M4.664 0.329 C4.782 0.214 4.841 0.156 4.908 0.134 C4.968 0.115 5.032 0.115 5.092 0.134 C5.159 0.156 5.218 0.214 5.336 0.329 L6.335 1.308 C6.386 1.358 6.412 1.383 6.441 1.401 C6.468 1.417 6.496 1.428 6.526 1.436 C6.559 1.444 6.595 1.444 6.666 1.445 L8.065 1.46 C8.23 1.461 8.313 1.462 8.376 1.495 C8.431 1.523 8.477 1.569 8.505 1.624 C8.538 1.687 8.539 1.77 8.54 1.935 L8.555 3.334 C8.556 3.405 8.556 3.441 8.564 3.474 C8.572 3.504 8.583 3.532 8.599 3.559 C8.617 3.588 8.642 3.614 8.692 3.665 L9.671 4.664 C9.786 4.782 9.844 4.841 9.866 4.908 C9.885 4.968 9.885 5.032 9.866 5.092 C9.844 5.159 9.786 5.218 9.671 5.336 L8.692 6.335 C8.642 6.386 8.617 6.412 8.599 6.441 C8.583 6.468 8.572 6.496 8.564 6.526 C8.556 6.559 8.556 6.595 8.555 6.666 L8.54 8.065 C8.539 8.23 8.538 8.313 8.505 8.376 C8.477 8.431 8.431 8.477 8.376 8.505 C8.313 8.538 8.23 8.539 8.065 8.54 L6.666 8.555 C6.595 8.556 6.559 8.556 6.526 8.564 C6.496 8.572 6.468 8.583 6.441 8.599 C6.412 8.617 6.386 8.642 6.335 8.692 L5.336 9.671 C5.218 9.786 5.159 9.844 5.092 9.866 C5.032 9.885 4.968 9.885 4.908 9.866 C4.841 9.844 4.782 9.786 4.664 9.671 L3.665 8.692 C3.614 8.642 3.588 8.617 3.559 8.599 C3.532 8.583 3.504 8.572 3.474 8.564 C3.441 8.556 3.405 8.556 3.334 8.555 L1.935 8.54 C1.77 8.539 1.687 8.538 1.624 8.505 C1.569 8.477 1.523 8.431 1.495 8.376 C1.462 8.313 1.461 8.23 1.46 8.065 L1.445 6.666 C1.444 6.595 1.444 6.559 1.436 6.526 C1.428 6.496 1.417 6.468 1.401 6.441 C1.383 6.412 1.358 6.386 1.308 6.335 L0.329 5.336 C0.214 5.218 0.156 5.159 0.134 5.092 C0.115 5.032 0.115 4.968 0.134 4.908 C0.156 4.841 0.214 4.782 0.329 4.664 L1.308 3.665 C1.358 3.614 1.383 3.588 1.401 3.559 C1.417 3.532 1.428 3.504 1.436 3.474 C1.444 3.441 1.444 3.405 1.445 3.334 L1.46 1.935 C1.461 1.77 1.462 1.687 1.495 1.624 C1.523 1.569 1.569 1.523 1.624 1.495 C1.687 1.462 1.77 1.461 1.935 1.46 L3.334 1.445 C3.405 1.444 3.441 1.444 3.474 1.436 C3.504 1.428 3.532 1.417 3.559 1.401 C3.588 1.383 3.614 1.358 3.665 1.308 L4.664 0.329 Z",
              fillRule: "nonzero"
            }
          ],
          fill: "var(--vesper-color-icon-icon-verified)"
        },
        {
          viewBox: "0 0 10 10",
          transform: "matrix(1 0 0 1 2.646446704864502 3.146446704864502)",
          paths: [
            {
              d: "M4.957 0.707 L1.604 4.061 L0 2.457 L0.707 1.75 L1.604 2.646 L4.25 0 L4.957 0.707 Z",
              fillRule: "evenodd"
            }
          ],
          fill: "var(--vesper-color-icon-icon-on-fill)"
        }
      ]
    },
    "verified-xs": {
      viewBox: "0 0 8 8",
      parts: [
        {
          viewBox: "0 0 8 8",
          transform: "matrix(1 0 0 1 0 0)",
          paths: [
            {
              d: "M3.664 0.329 C3.782 0.214 3.841 0.156 3.908 0.134 C3.968 0.115 4.032 0.115 4.092 0.134 C4.159 0.156 4.218 0.214 4.336 0.329 L5.041 1.019 C5.092 1.069 5.117 1.094 5.147 1.112 C5.173 1.128 5.201 1.14 5.231 1.147 C5.265 1.155 5.3 1.156 5.372 1.156 L6.358 1.167 C6.523 1.168 6.606 1.169 6.669 1.202 C6.724 1.23 6.77 1.276 6.798 1.331 C6.831 1.394 6.832 1.477 6.833 1.642 L6.844 2.628 C6.844 2.7 6.845 2.735 6.853 2.769 C6.86 2.799 6.872 2.827 6.888 2.853 C6.906 2.883 6.931 2.908 6.981 2.959 L7.671 3.664 C7.786 3.782 7.844 3.841 7.866 3.908 C7.885 3.968 7.885 4.032 7.866 4.092 C7.844 4.159 7.786 4.218 7.671 4.336 L6.981 5.041 C6.931 5.092 6.906 5.117 6.888 5.147 C6.872 5.173 6.86 5.201 6.853 5.231 C6.845 5.265 6.844 5.3 6.844 5.372 L6.833 6.358 C6.832 6.523 6.831 6.606 6.798 6.669 C6.77 6.724 6.724 6.77 6.669 6.798 C6.606 6.831 6.523 6.832 6.358 6.833 L5.372 6.844 C5.3 6.844 5.265 6.845 5.231 6.853 C5.201 6.86 5.173 6.872 5.147 6.888 C5.117 6.906 5.092 6.931 5.041 6.981 L4.336 7.671 C4.218 7.786 4.159 7.844 4.092 7.866 C4.032 7.885 3.968 7.885 3.908 7.866 C3.841 7.844 3.782 7.786 3.664 7.671 L2.959 6.981 C2.908 6.931 2.883 6.906 2.853 6.888 C2.827 6.872 2.799 6.86 2.769 6.853 C2.735 6.845 2.7 6.844 2.628 6.844 L1.642 6.833 C1.477 6.832 1.394 6.831 1.331 6.798 C1.276 6.77 1.23 6.724 1.202 6.669 C1.169 6.606 1.168 6.523 1.167 6.358 L1.156 5.372 C1.156 5.3 1.155 5.265 1.147 5.231 C1.14 5.201 1.128 5.173 1.112 5.147 C1.094 5.117 1.069 5.092 1.019 5.041 L0.329 4.336 C0.214 4.218 0.156 4.159 0.134 4.092 C0.115 4.032 0.115 3.968 0.134 3.908 C0.156 3.841 0.214 3.782 0.329 3.664 L1.019 2.959 C1.069 2.908 1.094 2.883 1.112 2.853 C1.128 2.827 1.14 2.799 1.147 2.769 C1.155 2.735 1.156 2.7 1.156 2.628 L1.167 1.642 C1.168 1.477 1.169 1.394 1.202 1.331 C1.23 1.276 1.276 1.23 1.331 1.202 C1.394 1.169 1.477 1.168 1.642 1.167 L2.628 1.156 C2.7 1.156 2.735 1.155 2.769 1.147 C2.799 1.14 2.827 1.128 2.853 1.112 C2.883 1.094 2.908 1.069 2.959 1.019 L3.664 0.329 Z",
              fillRule: "nonzero"
            }
          ],
          fill: "var(--vesper-color-icon-icon-verified)"
        },
        {
          viewBox: "0 0 8 8",
          transform: "matrix(1 0 0 1 2.117157459259033 2.5171573162078857)",
          paths: [
            {
              d: "M3.966 0.566 L1.283 3.249 L0 1.966 L0.566 1.4 L1.283 2.117 L3.4 0 L3.966 0.566 Z",
              fillRule: "evenodd"
            }
          ],
          fill: "var(--vesper-color-icon-icon-on-fill)"
        }
      ]
    },
    "verified-2xs": {
      viewBox: "0 0 6 6",
      parts: [
        {
          viewBox: "0 0 6 6",
          transform: "matrix(1 0 0 1 0 0)",
          paths: [
            {
              d: "M2.664 0.329 C2.782 0.214 2.841 0.156 2.908 0.134 C2.968 0.115 3.032 0.115 3.092 0.134 C3.159 0.156 3.218 0.214 3.336 0.329 L3.746 0.731 C3.797 0.781 3.823 0.806 3.852 0.824 C3.878 0.839 3.907 0.851 3.936 0.859 C3.97 0.867 4.006 0.867 4.077 0.868 L4.651 0.874 C4.816 0.876 4.899 0.876 4.962 0.909 C5.017 0.937 5.063 0.983 5.091 1.038 C5.124 1.101 5.124 1.184 5.126 1.349 L5.132 1.923 C5.133 1.994 5.133 2.03 5.141 2.064 C5.149 2.093 5.161 2.122 5.176 2.148 C5.194 2.177 5.219 2.203 5.269 2.254 L5.671 2.664 C5.786 2.782 5.844 2.841 5.866 2.908 C5.885 2.968 5.885 3.032 5.866 3.092 C5.844 3.159 5.786 3.218 5.671 3.336 L5.269 3.746 C5.219 3.797 5.194 3.823 5.176 3.852 C5.161 3.878 5.149 3.907 5.141 3.936 C5.133 3.97 5.133 4.006 5.132 4.077 L5.126 4.651 C5.124 4.816 5.124 4.899 5.091 4.962 C5.063 5.017 5.017 5.063 4.962 5.091 C4.899 5.124 4.816 5.124 4.651 5.126 L4.077 5.132 C4.006 5.133 3.97 5.133 3.936 5.141 C3.907 5.149 3.878 5.161 3.852 5.176 C3.823 5.194 3.797 5.219 3.746 5.269 L3.336 5.671 C3.218 5.786 3.159 5.844 3.092 5.866 C3.032 5.885 2.968 5.885 2.908 5.866 C2.841 5.844 2.782 5.786 2.664 5.671 L2.254 5.269 C2.203 5.219 2.177 5.194 2.148 5.176 C2.122 5.161 2.093 5.149 2.064 5.141 C2.03 5.133 1.994 5.133 1.923 5.132 L1.349 5.126 C1.184 5.124 1.101 5.124 1.038 5.091 C0.983 5.063 0.937 5.017 0.909 4.962 C0.876 4.899 0.876 4.816 0.874 4.651 L0.868 4.077 C0.867 4.006 0.867 3.97 0.859 3.936 C0.851 3.907 0.839 3.878 0.824 3.852 C0.806 3.823 0.781 3.797 0.731 3.746 L0.329 3.336 C0.214 3.218 0.156 3.159 0.134 3.092 C0.115 3.032 0.115 2.968 0.134 2.908 C0.156 2.841 0.214 2.782 0.329 2.664 L0.731 2.254 C0.781 2.203 0.806 2.177 0.824 2.148 C0.839 2.122 0.851 2.093 0.859 2.064 C0.867 2.03 0.867 1.994 0.868 1.923 L0.874 1.349 C0.876 1.184 0.876 1.101 0.909 1.038 C0.937 0.983 0.983 0.937 1.038 0.909 C1.101 0.876 1.184 0.876 1.349 0.874 L1.923 0.868 C1.994 0.867 2.03 0.867 2.064 0.859 C2.093 0.851 2.122 0.839 2.148 0.824 C2.177 0.806 2.203 0.781 2.254 0.731 L2.664 0.329 Z",
              fillRule: "nonzero"
            }
          ],
          fill: "var(--vesper-color-icon-icon-verified)"
        },
        {
          viewBox: "0 0 6 6",
          transform: "matrix(1 0 0 1 1.5878679752349854 1.887868046760559)",
          paths: [
            {
              d: "M2.974 0.424 L0.962 2.436 L0 1.474 L0.424 1.05 L0.962 1.588 L2.55 0 L2.974 0.424 Z",
              fillRule: "evenodd"
            }
          ],
          fill: "var(--vesper-color-icon-icon-on-fill)"
        }
      ]
    }
  },
  logo: {
    "brand/false": {
      width: 123,
      height: 24,
      parts: [
        {
          viewBox: "0 0 123 24",
          transform: "matrix(1 0 0 1 32.960941314697266 2.099609136581421)",
          paths: [
            {
              d: "M54.886 19.173 L54.886 5.959 L58.772 5.959 L58.772 19.173 L54.886 19.173 Z",
              fillRule: "nonzero"
            },
            {
              d: "M54.756 4.197 L54.756 0 L58.902 0 L58.902 4.197 L54.756 4.197 Z",
              fillRule: "nonzero"
            },
            {
              d: "M61.869 5.959 L61.869 19.173 L65.755 19.173 L65.755 12.074 C65.755 11.417 65.885 10.847 66.144 10.364 C66.42 9.88 66.792 9.5 67.258 9.224 C67.742 8.947 68.286 8.809 68.89 8.809 C69.599 8.809 70.134 8.99 70.497 9.353 C70.877 9.716 71.067 10.26 71.067 10.985 L71.067 19.173 L74.953 19.173 L74.953 10.234 C74.953 8.852 74.565 7.755 73.787 6.944 C73.01 6.115 71.887 5.7 70.419 5.7 C69.193 5.7 68.156 5.994 67.31 6.581 C66.634 7.046 66.09 7.643 65.678 8.372 L65.678 5.959 L61.869 5.959 Z",
              fillRule: "nonzero"
            },
            {
              d: "M85.665 17.955 C85.717 18.387 85.795 18.793 85.898 19.173 L89.785 19.173 C89.647 18.672 89.543 18.205 89.474 17.774 C89.422 17.325 89.396 16.884 89.396 16.452 L89.396 10.623 C89.396 9.034 88.895 7.816 87.893 6.97 C86.892 6.123 85.441 5.7 83.541 5.7 C81.71 5.7 80.267 6.089 79.214 6.866 C78.16 7.643 77.547 8.628 77.374 9.82 L81.079 9.82 C81.2 9.388 81.451 9.06 81.831 8.835 C82.228 8.61 82.755 8.498 83.411 8.498 C84.102 8.498 84.62 8.654 84.966 8.965 C85.328 9.258 85.51 9.673 85.51 10.208 L85.51 10.888 L82.245 11.348 C80.587 11.573 79.292 12.065 78.359 12.825 C77.443 13.568 76.986 14.552 76.986 15.779 C76.986 16.884 77.374 17.774 78.152 18.447 C78.929 19.104 79.974 19.432 81.287 19.432 C82.409 19.432 83.359 19.181 84.137 18.68 C84.758 18.28 85.252 17.725 85.619 17.016 C85.627 17.359 85.643 17.672 85.665 17.955 Z M85.51 14.38 L85.51 13.149 L82.893 13.55 C82.202 13.654 81.692 13.844 81.364 14.12 C81.036 14.397 80.872 14.777 80.872 15.26 C80.872 15.692 81.027 16.02 81.338 16.245 C81.649 16.47 82.064 16.582 82.582 16.582 C83.394 16.582 84.085 16.366 84.655 15.934 C85.225 15.485 85.51 14.967 85.51 14.38 Z",
              fillRule: "evenodd"
            },
            {
              d: "M30.419 5.959 L30.419 19.173 L34.305 19.173 L34.305 11.866 C34.305 11.245 34.435 10.709 34.694 10.26 C34.953 9.794 35.307 9.44 35.756 9.198 C36.223 8.939 36.732 8.809 37.285 8.809 C37.924 8.809 38.416 8.973 38.762 9.301 C39.124 9.612 39.306 10.105 39.306 10.778 L39.306 19.173 L43.192 19.173 L43.192 11.866 C43.192 11.245 43.322 10.709 43.581 10.26 C43.84 9.794 44.194 9.44 44.643 9.198 C45.109 8.939 45.619 8.809 46.172 8.809 C46.811 8.809 47.303 8.973 47.648 9.301 C48.011 9.612 48.193 10.105 48.193 10.778 L48.193 19.173 L52.079 19.173 L52.079 10.053 C52.079 8.757 51.69 7.712 50.913 6.918 C50.153 6.106 49.056 5.7 47.623 5.7 C46.413 5.7 45.377 5.994 44.513 6.581 C43.862 7.02 43.333 7.576 42.927 8.25 C42.734 7.734 42.433 7.273 42.026 6.866 C41.266 6.089 40.195 5.7 38.813 5.7 C37.656 5.7 36.663 5.994 35.834 6.581 C35.172 7.045 34.637 7.642 34.228 8.371 L34.228 5.959 L30.419 5.959 Z",
              fillRule: "nonzero"
            },
            {
              d: "M18.855 19.432 C17.922 19.432 17.119 19.233 16.445 18.836 C15.789 18.421 15.288 17.877 14.943 17.204 C14.597 16.513 14.424 15.744 14.424 14.898 L14.424 5.959 L18.311 5.959 L18.311 14.146 C18.311 14.872 18.492 15.416 18.855 15.779 C19.218 16.141 19.727 16.323 20.384 16.323 C20.971 16.323 21.489 16.185 21.938 15.908 C22.387 15.632 22.741 15.252 23 14.768 C23.277 14.267 23.415 13.697 23.415 13.058 L23.415 5.959 L27.301 5.959 L27.301 19.173 L23.493 19.173 L23.493 16.752 C23.081 17.472 22.537 18.072 21.86 18.551 C21.031 19.138 20.029 19.432 18.855 19.432 Z",
              fillRule: "nonzero"
            },
            {
              d: "M0 0.518 L0 19.173 L12.955 19.173 L12.955 16.115 L3.99 16.115 L3.99 0.518 L0 0.518 Z",
              fillRule: "nonzero"
            }
          ],
          fill: "var(--vesper-color-logo-logo-brand)"
        },
        {
          viewBox: "0 0 123 24",
          transform: "matrix(1 0 0 1 0 0)",
          paths: [
            {
              d: "M4.779 0 L0 0 L0 14.421 C0 17.06 2.14 19.2 4.779 19.2 L4.779 19.2 L4.779 19.2 C4.779 21.851 6.928 24 9.579 24 L19.117 24 L19.117 19.2 L4.779 19.2 L4.779 0 Z",
              fillRule: "nonzero"
            },
            {
              d: "M25.091 9.579 C25.091 6.94 22.951 4.8 20.312 4.8 L20.312 4.8 L20.312 4.8 C20.312 2.149 18.163 0 15.512 0 L5.974 0 L5.974 4.8 L20.312 4.8 L20.312 24 L25.091 24 L25.091 9.579 Z",
              fillRule: "nonzero"
            }
          ],
          fill: "var(--vesper-color-logo-logo-brand)"
        }
      ]
    },
    "gray-900/false": {
      width: 123,
      height: 24,
      parts: [
        {
          viewBox: "0 0 123 24",
          transform: "matrix(1 0 0 1 32.960941314697266 2.099609136581421)",
          paths: [
            {
              d: "M54.886 19.173 L54.886 5.959 L58.772 5.959 L58.772 19.173 L54.886 19.173 Z",
              fillRule: "nonzero"
            },
            {
              d: "M54.756 4.197 L54.756 0 L58.902 0 L58.902 4.197 L54.756 4.197 Z",
              fillRule: "nonzero"
            },
            {
              d: "M61.869 5.959 L61.869 19.173 L65.755 19.173 L65.755 12.074 C65.755 11.417 65.885 10.847 66.144 10.364 C66.42 9.88 66.792 9.5 67.258 9.224 C67.742 8.947 68.286 8.809 68.89 8.809 C69.599 8.809 70.134 8.99 70.497 9.353 C70.877 9.716 71.067 10.26 71.067 10.985 L71.067 19.173 L74.953 19.173 L74.953 10.234 C74.953 8.852 74.565 7.755 73.787 6.944 C73.01 6.115 71.887 5.7 70.419 5.7 C69.193 5.7 68.156 5.994 67.31 6.581 C66.634 7.046 66.09 7.643 65.678 8.372 L65.678 5.959 L61.869 5.959 Z",
              fillRule: "nonzero"
            },
            {
              d: "M85.665 17.955 C85.717 18.387 85.795 18.793 85.898 19.173 L89.785 19.173 C89.647 18.672 89.543 18.205 89.474 17.774 C89.422 17.325 89.396 16.884 89.396 16.452 L89.396 10.623 C89.396 9.034 88.895 7.816 87.893 6.97 C86.892 6.123 85.441 5.7 83.541 5.7 C81.71 5.7 80.267 6.089 79.214 6.866 C78.16 7.643 77.547 8.628 77.374 9.82 L81.079 9.82 C81.2 9.388 81.451 9.06 81.831 8.835 C82.228 8.61 82.755 8.498 83.411 8.498 C84.102 8.498 84.62 8.654 84.966 8.965 C85.328 9.258 85.51 9.673 85.51 10.208 L85.51 10.888 L82.245 11.348 C80.587 11.573 79.292 12.065 78.359 12.825 C77.443 13.568 76.986 14.552 76.986 15.779 C76.986 16.884 77.374 17.774 78.152 18.447 C78.929 19.104 79.974 19.432 81.287 19.432 C82.409 19.432 83.359 19.181 84.137 18.68 C84.758 18.28 85.252 17.725 85.619 17.016 C85.627 17.359 85.643 17.672 85.665 17.955 Z M85.51 14.38 L85.51 13.149 L82.893 13.55 C82.202 13.654 81.692 13.844 81.364 14.12 C81.036 14.397 80.872 14.777 80.872 15.26 C80.872 15.692 81.027 16.02 81.338 16.245 C81.649 16.47 82.064 16.582 82.582 16.582 C83.394 16.582 84.085 16.366 84.655 15.934 C85.225 15.485 85.51 14.967 85.51 14.38 Z",
              fillRule: "evenodd"
            },
            {
              d: "M30.419 5.959 L30.419 19.173 L34.305 19.173 L34.305 11.866 C34.305 11.245 34.435 10.709 34.694 10.26 C34.953 9.794 35.307 9.44 35.756 9.198 C36.223 8.939 36.732 8.809 37.285 8.809 C37.924 8.809 38.416 8.973 38.762 9.301 C39.124 9.612 39.306 10.105 39.306 10.778 L39.306 19.173 L43.192 19.173 L43.192 11.866 C43.192 11.245 43.322 10.709 43.581 10.26 C43.84 9.794 44.194 9.44 44.643 9.198 C45.109 8.939 45.619 8.809 46.172 8.809 C46.811 8.809 47.303 8.973 47.648 9.301 C48.011 9.612 48.193 10.105 48.193 10.778 L48.193 19.173 L52.079 19.173 L52.079 10.053 C52.079 8.757 51.69 7.712 50.913 6.918 C50.153 6.106 49.056 5.7 47.623 5.7 C46.413 5.7 45.377 5.994 44.513 6.581 C43.862 7.02 43.333 7.576 42.927 8.25 C42.734 7.734 42.433 7.273 42.026 6.866 C41.266 6.089 40.195 5.7 38.813 5.7 C37.656 5.7 36.663 5.994 35.834 6.581 C35.172 7.045 34.637 7.642 34.228 8.371 L34.228 5.959 L30.419 5.959 Z",
              fillRule: "nonzero"
            },
            {
              d: "M18.855 19.432 C17.922 19.432 17.119 19.233 16.445 18.836 C15.789 18.421 15.288 17.877 14.943 17.204 C14.597 16.513 14.424 15.744 14.424 14.898 L14.424 5.959 L18.311 5.959 L18.311 14.146 C18.311 14.872 18.492 15.416 18.855 15.779 C19.218 16.141 19.727 16.323 20.384 16.323 C20.971 16.323 21.489 16.185 21.938 15.908 C22.387 15.632 22.741 15.252 23 14.768 C23.277 14.267 23.415 13.697 23.415 13.058 L23.415 5.959 L27.301 5.959 L27.301 19.173 L23.493 19.173 L23.493 16.752 C23.081 17.472 22.537 18.072 21.86 18.551 C21.031 19.138 20.029 19.432 18.855 19.432 Z",
              fillRule: "nonzero"
            },
            {
              d: "M0 0.518 L0 19.173 L12.955 19.173 L12.955 16.115 L3.99 16.115 L3.99 0.518 L0 0.518 Z",
              fillRule: "nonzero"
            }
          ],
          fill: "var(--vesper-color-scales-gray-900)"
        },
        {
          viewBox: "0 0 123 24",
          transform: "matrix(1 0 0 1 0 0)",
          paths: [
            {
              d: "M4.779 0 L0 0 L0 14.421 C0 17.06 2.14 19.2 4.779 19.2 L4.779 19.2 L4.779 19.2 C4.779 21.851 6.928 24 9.579 24 L19.117 24 L19.117 19.2 L4.779 19.2 L4.779 0 Z",
              fillRule: "nonzero"
            },
            {
              d: "M25.091 9.579 C25.091 6.94 22.951 4.8 20.312 4.8 L20.312 4.8 L20.312 4.8 C20.312 2.149 18.163 0 15.512 0 L5.974 0 L5.974 4.8 L20.312 4.8 L20.312 24 L25.091 24 L25.091 9.579 Z",
              fillRule: "nonzero"
            }
          ],
          fill: "var(--vesper-color-scales-gray-900)"
        }
      ]
    },
    "gray-400/false": {
      width: 123,
      height: 24,
      parts: [
        {
          viewBox: "0 0 123 24",
          transform: "matrix(1 0 0 1 32.960941314697266 2.099609136581421)",
          paths: [
            {
              d: "M54.886 19.173 L54.886 5.959 L58.772 5.959 L58.772 19.173 L54.886 19.173 Z",
              fillRule: "nonzero"
            },
            {
              d: "M54.756 4.197 L54.756 0 L58.902 0 L58.902 4.197 L54.756 4.197 Z",
              fillRule: "nonzero"
            },
            {
              d: "M61.869 5.959 L61.869 19.173 L65.755 19.173 L65.755 12.074 C65.755 11.417 65.885 10.847 66.144 10.364 C66.42 9.88 66.792 9.5 67.258 9.224 C67.742 8.947 68.286 8.809 68.89 8.809 C69.599 8.809 70.134 8.99 70.497 9.353 C70.877 9.716 71.067 10.26 71.067 10.985 L71.067 19.173 L74.953 19.173 L74.953 10.234 C74.953 8.852 74.565 7.755 73.787 6.944 C73.01 6.115 71.887 5.7 70.419 5.7 C69.193 5.7 68.156 5.994 67.31 6.581 C66.634 7.046 66.09 7.643 65.678 8.372 L65.678 5.959 L61.869 5.959 Z",
              fillRule: "nonzero"
            },
            {
              d: "M85.665 17.955 C85.717 18.387 85.795 18.793 85.898 19.173 L89.785 19.173 C89.647 18.672 89.543 18.205 89.474 17.774 C89.422 17.325 89.396 16.884 89.396 16.452 L89.396 10.623 C89.396 9.034 88.895 7.816 87.893 6.97 C86.892 6.123 85.441 5.7 83.541 5.7 C81.71 5.7 80.267 6.089 79.214 6.866 C78.16 7.643 77.547 8.628 77.374 9.82 L81.079 9.82 C81.2 9.388 81.451 9.06 81.831 8.835 C82.228 8.61 82.755 8.498 83.411 8.498 C84.102 8.498 84.62 8.654 84.966 8.965 C85.328 9.258 85.51 9.673 85.51 10.208 L85.51 10.888 L82.245 11.348 C80.587 11.573 79.292 12.065 78.359 12.825 C77.443 13.568 76.986 14.552 76.986 15.779 C76.986 16.884 77.374 17.774 78.152 18.447 C78.929 19.104 79.974 19.432 81.287 19.432 C82.409 19.432 83.359 19.181 84.137 18.68 C84.758 18.28 85.252 17.725 85.619 17.016 C85.627 17.359 85.643 17.672 85.665 17.955 Z M85.51 14.38 L85.51 13.149 L82.893 13.55 C82.202 13.654 81.692 13.844 81.364 14.12 C81.036 14.397 80.872 14.777 80.872 15.26 C80.872 15.692 81.027 16.02 81.338 16.245 C81.649 16.47 82.064 16.582 82.582 16.582 C83.394 16.582 84.085 16.366 84.655 15.934 C85.225 15.485 85.51 14.967 85.51 14.38 Z",
              fillRule: "evenodd"
            },
            {
              d: "M30.419 5.959 L30.419 19.173 L34.305 19.173 L34.305 11.866 C34.305 11.245 34.435 10.709 34.694 10.26 C34.953 9.794 35.307 9.44 35.756 9.198 C36.223 8.939 36.732 8.809 37.285 8.809 C37.924 8.809 38.416 8.973 38.762 9.301 C39.124 9.612 39.306 10.105 39.306 10.778 L39.306 19.173 L43.192 19.173 L43.192 11.866 C43.192 11.245 43.322 10.709 43.581 10.26 C43.84 9.794 44.194 9.44 44.643 9.198 C45.109 8.939 45.619 8.809 46.172 8.809 C46.811 8.809 47.303 8.973 47.648 9.301 C48.011 9.612 48.193 10.105 48.193 10.778 L48.193 19.173 L52.079 19.173 L52.079 10.053 C52.079 8.757 51.69 7.712 50.913 6.918 C50.153 6.106 49.056 5.7 47.623 5.7 C46.413 5.7 45.377 5.994 44.513 6.581 C43.862 7.02 43.333 7.576 42.927 8.25 C42.734 7.734 42.433 7.273 42.026 6.866 C41.266 6.089 40.195 5.7 38.813 5.7 C37.656 5.7 36.663 5.994 35.834 6.581 C35.172 7.045 34.637 7.642 34.228 8.371 L34.228 5.959 L30.419 5.959 Z",
              fillRule: "nonzero"
            },
            {
              d: "M18.855 19.432 C17.922 19.432 17.119 19.233 16.445 18.836 C15.789 18.421 15.288 17.877 14.943 17.204 C14.597 16.513 14.424 15.744 14.424 14.898 L14.424 5.959 L18.311 5.959 L18.311 14.146 C18.311 14.872 18.492 15.416 18.855 15.779 C19.218 16.141 19.727 16.323 20.384 16.323 C20.971 16.323 21.489 16.185 21.938 15.908 C22.387 15.632 22.741 15.252 23 14.768 C23.277 14.267 23.415 13.697 23.415 13.058 L23.415 5.959 L27.301 5.959 L27.301 19.173 L23.493 19.173 L23.493 16.752 C23.081 17.472 22.537 18.072 21.86 18.551 C21.031 19.138 20.029 19.432 18.855 19.432 Z",
              fillRule: "nonzero"
            },
            {
              d: "M0 0.518 L0 19.173 L12.955 19.173 L12.955 16.115 L3.99 16.115 L3.99 0.518 L0 0.518 Z",
              fillRule: "nonzero"
            }
          ],
          fill: "var(--vesper-color-text-text-disabled)"
        },
        {
          viewBox: "0 0 123 24",
          transform: "matrix(1 0 0 1 0 0)",
          paths: [
            {
              d: "M4.779 0 L0 0 L0 14.421 C0 17.06 2.14 19.2 4.779 19.2 L4.779 19.2 L4.779 19.2 C4.779 21.851 6.928 24 9.579 24 L19.117 24 L19.117 19.2 L4.779 19.2 L4.779 0 Z",
              fillRule: "nonzero"
            },
            {
              d: "M25.091 9.579 C25.091 6.94 22.951 4.8 20.312 4.8 L20.312 4.8 L20.312 4.8 C20.312 2.149 18.163 0 15.512 0 L5.974 0 L5.974 4.8 L20.312 4.8 L20.312 24 L25.091 24 L25.091 9.579 Z",
              fillRule: "nonzero"
            }
          ],
          fill: "var(--vesper-color-text-text-disabled)"
        }
      ]
    },
    "white/false": {
      width: 123,
      height: 24,
      parts: [
        {
          viewBox: "0 0 123 24",
          transform: "matrix(1 0 0 1 32.960941314697266 2.099609136581421)",
          paths: [
            {
              d: "M54.886 19.173 L54.886 5.959 L58.772 5.959 L58.772 19.173 L54.886 19.173 Z",
              fillRule: "nonzero"
            },
            {
              d: "M54.756 4.197 L54.756 0 L58.902 0 L58.902 4.197 L54.756 4.197 Z",
              fillRule: "nonzero"
            },
            {
              d: "M61.869 5.959 L61.869 19.173 L65.755 19.173 L65.755 12.074 C65.755 11.417 65.885 10.847 66.144 10.364 C66.42 9.88 66.792 9.5 67.258 9.224 C67.742 8.947 68.286 8.809 68.89 8.809 C69.599 8.809 70.134 8.99 70.497 9.353 C70.877 9.716 71.067 10.26 71.067 10.985 L71.067 19.173 L74.953 19.173 L74.953 10.234 C74.953 8.852 74.565 7.755 73.787 6.944 C73.01 6.115 71.887 5.7 70.419 5.7 C69.193 5.7 68.156 5.994 67.31 6.581 C66.634 7.046 66.09 7.643 65.678 8.372 L65.678 5.959 L61.869 5.959 Z",
              fillRule: "nonzero"
            },
            {
              d: "M85.665 17.955 C85.717 18.387 85.795 18.793 85.898 19.173 L89.785 19.173 C89.647 18.672 89.543 18.205 89.474 17.774 C89.422 17.325 89.396 16.884 89.396 16.452 L89.396 10.623 C89.396 9.034 88.895 7.816 87.893 6.97 C86.892 6.123 85.441 5.7 83.541 5.7 C81.71 5.7 80.267 6.089 79.214 6.866 C78.16 7.643 77.547 8.628 77.374 9.82 L81.079 9.82 C81.2 9.388 81.451 9.06 81.831 8.835 C82.228 8.61 82.755 8.498 83.411 8.498 C84.102 8.498 84.62 8.654 84.966 8.965 C85.328 9.258 85.51 9.673 85.51 10.208 L85.51 10.888 L82.245 11.348 C80.587 11.573 79.292 12.065 78.359 12.825 C77.443 13.568 76.986 14.552 76.986 15.779 C76.986 16.884 77.374 17.774 78.152 18.447 C78.929 19.104 79.974 19.432 81.287 19.432 C82.409 19.432 83.359 19.181 84.137 18.68 C84.758 18.28 85.252 17.725 85.619 17.016 C85.627 17.359 85.643 17.672 85.665 17.955 Z M85.51 14.38 L85.51 13.149 L82.893 13.55 C82.202 13.654 81.692 13.844 81.364 14.12 C81.036 14.397 80.872 14.777 80.872 15.26 C80.872 15.692 81.027 16.02 81.338 16.245 C81.649 16.47 82.064 16.582 82.582 16.582 C83.394 16.582 84.085 16.366 84.655 15.934 C85.225 15.485 85.51 14.967 85.51 14.38 Z",
              fillRule: "evenodd"
            },
            {
              d: "M30.419 5.959 L30.419 19.173 L34.305 19.173 L34.305 11.866 C34.305 11.245 34.435 10.709 34.694 10.26 C34.953 9.794 35.307 9.44 35.756 9.198 C36.223 8.939 36.732 8.809 37.285 8.809 C37.924 8.809 38.416 8.973 38.762 9.301 C39.124 9.612 39.306 10.105 39.306 10.778 L39.306 19.173 L43.192 19.173 L43.192 11.866 C43.192 11.245 43.322 10.709 43.581 10.26 C43.84 9.794 44.194 9.44 44.643 9.198 C45.109 8.939 45.619 8.809 46.172 8.809 C46.811 8.809 47.303 8.973 47.648 9.301 C48.011 9.612 48.193 10.105 48.193 10.778 L48.193 19.173 L52.079 19.173 L52.079 10.053 C52.079 8.757 51.69 7.712 50.913 6.918 C50.153 6.106 49.056 5.7 47.623 5.7 C46.413 5.7 45.377 5.994 44.513 6.581 C43.862 7.02 43.333 7.576 42.927 8.25 C42.734 7.734 42.433 7.273 42.026 6.866 C41.266 6.089 40.195 5.7 38.813 5.7 C37.656 5.7 36.663 5.994 35.834 6.581 C35.172 7.045 34.637 7.642 34.228 8.371 L34.228 5.959 L30.419 5.959 Z",
              fillRule: "nonzero"
            },
            {
              d: "M18.855 19.432 C17.922 19.432 17.119 19.233 16.445 18.836 C15.789 18.421 15.288 17.877 14.943 17.204 C14.597 16.513 14.424 15.744 14.424 14.898 L14.424 5.959 L18.311 5.959 L18.311 14.146 C18.311 14.872 18.492 15.416 18.855 15.779 C19.218 16.141 19.727 16.323 20.384 16.323 C20.971 16.323 21.489 16.185 21.938 15.908 C22.387 15.632 22.741 15.252 23 14.768 C23.277 14.267 23.415 13.697 23.415 13.058 L23.415 5.959 L27.301 5.959 L27.301 19.173 L23.493 19.173 L23.493 16.752 C23.081 17.472 22.537 18.072 21.86 18.551 C21.031 19.138 20.029 19.432 18.855 19.432 Z",
              fillRule: "nonzero"
            },
            {
              d: "M0 0.518 L0 19.173 L12.955 19.173 L12.955 16.115 L3.99 16.115 L3.99 0.518 L0 0.518 Z",
              fillRule: "nonzero"
            }
          ],
          fill: "var(--vesper-color-text-text-on-fill)"
        },
        {
          viewBox: "0 0 123 24",
          transform: "matrix(1 0 0 1 0 0)",
          paths: [
            {
              d: "M4.779 0 L0 0 L0 14.421 C0 17.06 2.14 19.2 4.779 19.2 L4.779 19.2 L4.779 19.2 C4.779 21.851 6.928 24 9.579 24 L19.117 24 L19.117 19.2 L4.779 19.2 L4.779 0 Z",
              fillRule: "nonzero"
            },
            {
              d: "M25.091 9.579 C25.091 6.94 22.951 4.8 20.312 4.8 L20.312 4.8 L20.312 4.8 C20.312 2.149 18.163 0 15.512 0 L5.974 0 L5.974 4.8 L20.312 4.8 L20.312 24 L25.091 24 L25.091 9.579 Z",
              fillRule: "nonzero"
            }
          ],
          fill: "var(--vesper-color-text-text-on-fill)"
        }
      ]
    },
    "gray-900/true": {
      width: 24,
      height: 24,
      parts: [
        {
          viewBox: "0 0 24 24",
          transform: "matrix(1 0 0 1 0 0)",
          paths: [
            {
              d: "M4.779 0 L0 0 L0 14.421 C0 17.06 2.14 19.2 4.779 19.2 L4.779 19.2 L4.779 19.2 C4.779 21.851 6.928 24 9.579 24 L19.117 24 L19.117 19.2 L4.779 19.2 L4.779 0 Z",
              fillRule: "nonzero"
            },
            {
              d: "M25.091 9.579 C25.091 6.94 22.951 4.8 20.312 4.8 L20.312 4.8 L20.312 4.8 C20.312 2.149 18.163 0 15.512 0 L5.974 0 L5.974 4.8 L20.312 4.8 L20.312 24 L25.091 24 L25.091 9.579 Z",
              fillRule: "nonzero"
            }
          ],
          fill: "var(--vesper-color-scales-gray-900)"
        }
      ]
    },
    "brand/true": {
      width: 24,
      height: 24,
      parts: [
        {
          viewBox: "0 0 24 24",
          transform: "matrix(1 0 0 1 0 0)",
          paths: [
            {
              d: "M4.779 0 L0 0 L0 14.421 C0 17.06 2.14 19.2 4.779 19.2 L4.779 19.2 L4.779 19.2 C4.779 21.851 6.928 24 9.579 24 L19.117 24 L19.117 19.2 L4.779 19.2 L4.779 0 Z",
              fillRule: "nonzero"
            },
            {
              d: "M25.091 9.579 C25.091 6.94 22.951 4.8 20.312 4.8 L20.312 4.8 L20.312 4.8 C20.312 2.149 18.163 0 15.512 0 L5.974 0 L5.974 4.8 L20.312 4.8 L20.312 24 L25.091 24 L25.091 9.579 Z",
              fillRule: "nonzero"
            }
          ],
          fill: "var(--vesper-color-logo-logo-brand)"
        }
      ]
    },
    "gray-400/true": {
      width: 24,
      height: 24,
      parts: [
        {
          viewBox: "0 0 24 24",
          transform: "matrix(1 0 0 1 0 0)",
          paths: [
            {
              d: "M4.779 0 L0 0 L0 14.421 C0 17.06 2.14 19.2 4.779 19.2 L4.779 19.2 L4.779 19.2 C4.779 21.851 6.928 24 9.579 24 L19.117 24 L19.117 19.2 L4.779 19.2 L4.779 0 Z",
              fillRule: "nonzero"
            },
            {
              d: "M25.091 9.579 C25.091 6.94 22.951 4.8 20.312 4.8 L20.312 4.8 L20.312 4.8 C20.312 2.149 18.163 0 15.512 0 L5.974 0 L5.974 4.8 L20.312 4.8 L20.312 24 L25.091 24 L25.091 9.579 Z",
              fillRule: "nonzero"
            }
          ],
          fill: "var(--vesper-color-text-text-disabled)"
        }
      ]
    },
    "white/true": {
      width: 24,
      height: 24,
      parts: [
        {
          viewBox: "0 0 24 24",
          transform: "matrix(1 0 0 1 0 0)",
          paths: [
            {
              d: "M4.779 0 L0 0 L0 14.421 C0 17.06 2.14 19.2 4.779 19.2 L4.779 19.2 L4.779 19.2 C4.779 21.851 6.928 24 9.579 24 L19.117 24 L19.117 19.2 L4.779 19.2 L4.779 0 Z",
              fillRule: "nonzero"
            },
            {
              d: "M25.091 9.579 C25.091 6.94 22.951 4.8 20.312 4.8 L20.312 4.8 L20.312 4.8 C20.312 2.149 18.163 0 15.512 0 L5.974 0 L5.974 4.8 L20.312 4.8 L20.312 24 L25.091 24 L25.091 9.579 Z",
              fillRule: "nonzero"
            }
          ],
          fill: "var(--vesper-color-text-text-on-fill)"
        }
      ]
    }
  },
  groupSizes: {
    lg: {
      size: 40,
      gap: -8
    },
    md: {
      size: 32,
      gap: -6
    },
    sm: {
      size: 24,
      gap: -4
    }
  }
};

// src/design-system.jsx
var ThemeContext = /* @__PURE__ */ createContext({ theme: "Light", corner: "Rounded" });
function DesignSystemProvider({ theme = "Light", corner = "Rounded", children, className = "", ...props }) {
  const activeTheme = theme === "Darkest" ? "Dark" : theme;
  return /* @__PURE__ */ React2.createElement(ThemeContext.Provider, { value: { theme: activeTheme, corner } }, /* @__PURE__ */ React2.createElement("div", { className: "lumina-theme " + className, "data-lumina-theme": activeTheme, "data-lumina-corner": corner, ...props }, children));
}
function useDesignSystem() {
  return useContext(ThemeContext);
}
var radiusTokens = ["none", "2xs", "xs", "sm", "md", "lg", "xl", "2xl", "3xl", "4xl", "5xl", "6xl", "7xl", "full"];
function RadiusScope({ radius, children }) {
  if (!radiusTokens.includes(radius)) return children;
  return /* @__PURE__ */ React2.createElement("div", { className: "lu-radius-scope", style: { "--lu-custom-radius": "calc(var(--vesper-radius-" + radius + ") * 1px)" } }, children);
}
var icons = /* @__PURE__ */ (() => ({ ...icons_default, DotsHorizontal: {
  ...icons_default.CircleDotsHorizontal,
  // Keep the original StyloKit dot strokes and omit the enclosing circle for compact dropdowns.
  svg: icons_default.CircleDotsHorizontal.svg.replace(/(M8 12H8\.01)M[^"]+/, "$1")
} }))();
var iconNames = /* @__PURE__ */ Object.keys(icons);
var iconData = icons;
function Icon({ name, size = 20, className = "", title, ...props }) {
  const icon = icons[name];
  if (!icon) return null;
  return /* @__PURE__ */ React2.createElement("span", { className: "lu-icon " + className, style: { width: size, height: size }, role: title ? "img" : void 0, "aria-label": title, "aria-hidden": title ? void 0 : true, ...props, dangerouslySetInnerHTML: { __html: icon.svg } });
}
var cx = (...values) => values.filter(Boolean).join(" ");
function SourceGlyph({ name, size = 20, className, ...props }) {
  const icon = shapes[name] || extended_details_default.shapes[name];
  if (!icon) return null;
  return /* @__PURE__ */ React2.createElement("svg", { className, width: size, height: size, viewBox: icon.viewBox, "aria-hidden": "true", focusable: "false", ...props }, (icon.parts || [icon]).map((part, i) => /* @__PURE__ */ React2.createElement("g", { key: i, transform: part.transform, fill: part.fill || "currentColor" }, part.paths.map((path, index) => /* @__PURE__ */ React2.createElement("path", { key: index, d: path.d, fillRule: path.fillRule })))));
}
var CloseButton = /* @__PURE__ */ forwardRef(function CloseButton2({ color = "gray", label = "Dismiss", className, type = "button", ...props }, ref) {
  return /* @__PURE__ */ React2.createElement("button", { type, ref, "aria-label": label, "data-color": color, className: cx("lu-close-button", className), ...props }, /* @__PURE__ */ React2.createElement(Icon, { name: "XAlphabet", size: 20 }));
});
var textStyles = typography_default;
var componentVariants = variants_default;
function Text({ as, variant = "body-sm", className, children, ...props }) {
  const key = variant.toLowerCase().replaceAll(" | ", "-").replaceAll(" ", "-");
  const Component = as || (key.startsWith("heading-") ? "h2" : "span");
  return /* @__PURE__ */ React2.createElement(Component, { className: cx("lu-text", className), "data-text-style": key, ...props }, children);
}
function Heading({ size = "2xl", as = "h2", ...props }) {
  return /* @__PURE__ */ React2.createElement(Text, { as, variant: "heading-" + size, ...props });
}
function Paragraph({ size = "md", emphasis, as = "p", ...props }) {
  return /* @__PURE__ */ React2.createElement(Text, { as, variant: "paragraph-" + size + (emphasis === "medium" ? "-medium" : ""), ...props });
}
function Body({ size = "sm", emphasis, as = "p", ...props }) {
  return /* @__PURE__ */ React2.createElement(Text, { as, variant: "body-" + size + (emphasis ? "-" + emphasis : ""), ...props });
}
function normalizeColor(color, tone) {
  return color || (tone === "default" || !tone ? "gray" : tone);
}
var ModalActionTone = /* @__PURE__ */ createContext("default");
var Button = /* @__PURE__ */ forwardRef(function Button2({ variant = "primary", size = "md", tone: explicitTone, icon, endIcon, loading = false, disabled = false, className, children, type = "button", ...props }, ref) {
  const modalTone = useContext(ModalActionTone);
  const tone = explicitTone ?? (variant === "primary" ? modalTone : "default");
  return /* @__PURE__ */ React2.createElement("button", { ref, type, className: cx("lu-button", className), "data-variant": variant, "data-size": size, "data-tone": tone, disabled: disabled || loading, "aria-busy": loading || void 0, ...props }, loading ? /* @__PURE__ */ React2.createElement(Icon, { name: "Loader", size: 20, className: "lu-button-leading lu-spin" }) : icon && /* @__PURE__ */ React2.createElement(Icon, { name: icon, size: 20, className: "lu-button-leading" }), children !== void 0 && children !== null && /* @__PURE__ */ React2.createElement("span", { className: "lu-button-label" }, /* @__PURE__ */ React2.createElement("span", null, children)), endIcon && /* @__PURE__ */ React2.createElement(Icon, { name: endIcon, size: 20, className: "lu-button-trailing" }));
});
var IconButton = /* @__PURE__ */ forwardRef(function IconButton2({ icon, label, className, ...props }, ref) {
  return /* @__PURE__ */ React2.createElement(Button, { ref, icon, "aria-label": label, title: label, className: cx("lu-icon-button", className), ...props });
});
function Badge({ children, tone = "default", color, size = "md", strong = false, borderless = false, icon, endIcon, className, ...props }) {
  if (size === "xs") size = "sm";
  return /* @__PURE__ */ React2.createElement("span", { className: cx("lu-badge", className), "data-size": size, "data-color": normalizeColor(color, tone), "data-tone": tone, "data-strong": strong, "data-borderless": strong || borderless, ...props }, icon && /* @__PURE__ */ React2.createElement(Icon, { name: icon, size: 16, className: "lu-badge-leading" }), /* @__PURE__ */ React2.createElement("span", { className: "lu-badge-label" }, /* @__PURE__ */ React2.createElement("span", null, children)), endIcon && /* @__PURE__ */ React2.createElement(Icon, { name: endIcon, size: 16, className: "lu-badge-trailing" }));
}
function CounterBadge({ size = "sm", className, ...props }) {
  return /* @__PURE__ */ React2.createElement(Badge, { size, className: cx("lu-counter-badge", className), ...props });
}
function Logo({ size = "xs", color, onlyIcon = false, className, ...props }) {
  const gradientId = "vesper-mark-" + useId().replace(/:/g, "");
  const logoColor = color ?? "brand";
  const source = extended_details_default.logo[logoColor + "/" + onlyIcon] || extended_details_default.logo["gray-900/" + onlyIcon];
  const height = { xs: 24, sm: 32, md: 40, lg: 48, xl: 56, "2xl": 64, "3xl": 80 }[size] || 24;
  const brand = logoColor === "brand";
  const gradient = brand || logoColor === "gray-900" || logoColor === "white";
  const stops = brand ? ["#5500EE", "#8A44F8", "#CB9BFF"] : logoColor === "white" ? [
    "var(--vesper-color-scales-white-black-white)",
    "var(--vesper-color-scales-white-black-white)",
    "var(--vesper-color-scales-white-black-white)"
  ] : [
    "var(--vesper-color-scales-gray-900)",
    "var(--vesper-color-scales-gray-600)",
    "var(--vesper-color-scales-gray-400)"
  ];
  return /* @__PURE__ */ React2.createElement("svg", { className: cx("lu-logo", className), viewBox: "0 0 " + source.width + " " + source.height, width: Math.round(source.width * height / source.height), height, role: "img", "aria-label": "Vesper", ...props }, gradient && /* @__PURE__ */ React2.createElement("defs", null, /* @__PURE__ */ React2.createElement("linearGradient", { id: gradientId, gradientUnits: "userSpaceOnUse", x1: "16", y1: "8", x2: "64", y2: "0" }, stops.map((stop, i) => /* @__PURE__ */ React2.createElement("stop", { key: i, offset: i / 2, stopColor: stop, stopOpacity: logoColor === "white" ? [1, 0.8, 0][i] : void 0 })))), /* @__PURE__ */ React2.createElement("g", { transform: "scale(.375)", fill: gradient ? "url(#" + gradientId + ")" : source.parts[0].fill }, [0, 90, 180, 270].map((angle) => /* @__PURE__ */ React2.createElement("path", { key: angle, transform: "rotate(" + angle + " 32 32)", d: "M16 0H49A15 15 0 0 1 64 15V16H16Z" }))), !onlyIcon && /* @__PURE__ */ React2.createElement("text", { x: "32.961", y: "20.2", textLength: "89.785", lengthAdjust: "spacingAndGlyphs", fontFamily: "Inter, sans-serif", fontWeight: "700", fontSize: "22", fill: source.parts[0].fill }, "Vesper"));
}
var avatarSizes = { "3xs": 16, "2xs": 20, xs: 24, sm: 32, md: 40, lg: 48, xl: 56, "2xl": 64 };
function Avatar({ src, alt = "", name = "", size = "md", status, className, initials, ...props }) {
  const pixels = typeof size === "number" ? size : avatarSizes[size] || 40;
  const namedSize = typeof size === "string" ? size : Object.keys(avatarSizes).find((s) => avatarSizes[s] === pixels);
  const label = initials ?? name.split(" ").filter(Boolean).slice(0, 2).map((s) => s[0]?.toUpperCase()).join("");
  const verified = extended_details_default.shapes["verified-" + namedSize];
  return /* @__PURE__ */ React2.createElement("span", { className: cx("lu-avatar", className), "data-size": namedSize, "data-content": src ? "image" : label ? "initials" : "placeholder", style: { width: pixels, height: pixels }, ...props }, src ? /* @__PURE__ */ React2.createElement("img", { src, alt: alt || name }) : label ? /* @__PURE__ */ React2.createElement("span", { className: "lu-avatar-initials", "aria-label": name || label }, label) : /* @__PURE__ */ React2.createElement(Icon, { name: "User", size: pixels / 2 }), status && /* @__PURE__ */ React2.createElement("span", { className: "lu-avatar-status", role: "img", "data-status": status, "aria-label": status }, status === "verified" && (verified ? /* @__PURE__ */ React2.createElement(SourceGlyph, { name: "verified-" + namedSize, size: parseInt(verified.viewBox.split(" ")[2]) }) : /* @__PURE__ */ React2.createElement(Icon, { name: "Check", size: Math.max(8, pixels / 5) }))));
}
function AvatarGroup({ items, size = "md", max = 10, overflowCount, ...props }) {
  const layout = extended_details_default.groupSizes[size] || extended_details_default.groupSizes.md;
  const avatarSize = Object.keys(avatarSizes).find((key) => avatarSizes[key] === layout.size);
  const rest = overflowCount ?? Math.max(0, items.length - max);
  return /* @__PURE__ */ React2.createElement("span", { className: "lu-avatar-group", "data-size": size, style: { "--lu-avatar-overlap": layout.gap + "px" }, ...props }, items.slice(0, max).map((item, index) => /* @__PURE__ */ React2.createElement(Avatar, { key: item.id || index, ...item, size: avatarSize })), rest > 0 && /* @__PURE__ */ React2.createElement(Avatar, { size: avatarSize, initials: "+" + rest }));
}
function Field({ label, hint, error, id, children, required }) {
  const uid = useId();
  const fieldId = id || uid;
  const disabled = Boolean(children.props.disabled);
  const describedBy = [children.props["aria-describedby"], hint || error ? fieldId + "-hint" : null].filter(Boolean).join(" ") || void 0;
  return /* @__PURE__ */ React2.createElement("div", { className: "lu-field", "data-disabled": disabled }, label && /* @__PURE__ */ React2.createElement("label", { className: "lu-field-label", htmlFor: fieldId, onClick: (event) => event.preventDefault() }, /* @__PURE__ */ React2.createElement("span", null, label), required && /* @__PURE__ */ React2.createElement("span", { className: "lu-required" }, "*")), React2.cloneElement(children, { id: fieldId, required, "aria-invalid": Boolean(error) || children.props["aria-invalid"] === true || children.props["aria-invalid"] === "true", "aria-describedby": describedBy }), (hint || error) && /* @__PURE__ */ React2.createElement("span", { className: "lu-field-hint", id: fieldId + "-hint", "data-error": Boolean(error) }, /* @__PURE__ */ React2.createElement(Icon, { name: error ? "CircleExclamation" : "CircleInformation", size: 20 }), /* @__PURE__ */ React2.createElement("span", null, error || hint)));
}
var inputVariants = {
  email: { type: "email", icon: "Mail", sourceVariant: "custom" },
  password: { type: "password", icon: "Lock", sourceVariant: "password", action: "password" },
  "share-link": { type: "url", icon: "Link", sourceVariant: "share-link", action: "copy" },
  yourdomain: { type: "text", sourceVariant: "website", prefix: "https://", suffix: ".com" },
  website: { type: "text", sourceVariant: "website", prefix: "https://", suffix: ".com" },
  date: { type: "date", icon: "Calendar", sourceVariant: "datepicker" },
  amount: { type: "number", sourceVariant: "left-select", currencyPosition: "left" },
  price: { type: "number", sourceVariant: "right-select", prefix: "$", currencyPosition: "right" }
};
function useFilled(value, defaultValue) {
  const [localValue, setLocalValue] = useState(defaultValue ?? "");
  const current = value ?? localValue;
  return [String(current).length > 0, setLocalValue];
}
var TextInput = /* @__PURE__ */ forwardRef(function TextInput2({ label, hint, error, icon, endIcon, variant = "custom", size = "md", className, id, required, ...props }, ref) {
  const config = inputVariants[variant] || {};
  return /* @__PURE__ */ React2.createElement(Field, { ...{ label, hint, error, id, required } }, /* @__PURE__ */ React2.createElement(InputControl, { ...config, ...props, ref, icon: icon === void 0 ? config.icon : icon, endIcon, size, className }));
});
var InputControl = /* @__PURE__ */ forwardRef(function InputControl2({ icon, endIcon, size, className, id, sourceVariant = "custom", value, defaultValue, onChange, onValueChange, type = "text", action, prefix, suffix, currencyPosition, currency = "USD", currencyOptions = ["USD", "EUR", "GBP"], onCurrencyChange, onCopy, ...props }, ref) {
  const [filled, setFilled] = useFilled(value, defaultValue);
  const [revealed, setRevealed] = useState(false);
  const input = React2.useRef(null);
  React2.useImperativeHandle(ref, () => input.current);
  useFormReset(input, () => {
    if (value === void 0) setFilled(input.current?.value || "");
  });
  const segmented = !["custom", "datepicker"].includes(sourceVariant);
  function copyValue() {
    const text = input.current?.value || "";
    if (onCopy) onCopy(text);
    else navigator.clipboard?.writeText(text).catch(() => {
    });
  }
  const control = /* @__PURE__ */ React2.createElement("input", { id, ref: input, type: action === "password" && revealed ? "text" : type, value, defaultValue, onChange: (e) => {
    setFilled(e.target.value);
    onValueChange?.(e.target.value);
    onChange?.(e);
  }, ...props });
  const inputContent = /* @__PURE__ */ React2.createElement(React2.Fragment, null, icon && /* @__PURE__ */ React2.createElement(Icon, { name: icon, size: 20 }), " ", control, endIcon && /* @__PURE__ */ React2.createElement(Icon, { name: endIcon, size: 20 }));
  const currencyControl = /* @__PURE__ */ React2.createElement("span", { className: "lu-input-currency", "data-position": currencyPosition }, /* @__PURE__ */ React2.createElement("select", { "aria-label": "Currency", defaultValue: currency, disabled: props.disabled, onChange: (e) => onCurrencyChange?.(e.target.value) }, currencyOptions.map((option) => /* @__PURE__ */ React2.createElement("option", { key: option }, option))), /* @__PURE__ */ React2.createElement(Icon, { name: "ChevronDown", size: 20 }));
  return /* @__PURE__ */ React2.createElement("div", { className: cx("lu-input-wrap", className), "data-size": size, "data-source-variant": sourceVariant, "data-invalid": Boolean(props["aria-invalid"]), "data-filled": filled }, currencyPosition === "left" && currencyControl, prefix != null && /* @__PURE__ */ React2.createElement("span", { className: "lu-input-prefix" }, prefix), segmented ? /* @__PURE__ */ React2.createElement("span", { className: "lu-input-content" }, inputContent) : inputContent, suffix != null && /* @__PURE__ */ React2.createElement("span", { className: "lu-input-suffix" }, suffix), currencyPosition === "right" && currencyControl, action === "password" && /* @__PURE__ */ React2.createElement(IconButton, { className: "lu-input-action", icon: "Eye", label: revealed ? "Hide password" : "Show password", variant: "ghost-secondary", size: "md", disabled: props.disabled, onClick: () => setRevealed((v) => !v), "aria-pressed": revealed }), action === "copy" && /* @__PURE__ */ React2.createElement(IconButton, { className: "lu-input-action", icon: "Files", label: "Copy link", variant: "secondary", size: "md", disabled: props.disabled, onClick: copyValue }));
});
var TextAreaControl = /* @__PURE__ */ forwardRef(function TextAreaControl2({ value, defaultValue, onChange, onValueChange, className, ...props }, ref) {
  const [filled, setFilled] = useFilled(value, defaultValue);
  const input = React2.useRef(null);
  React2.useImperativeHandle(ref, () => input.current);
  useFormReset(input, () => {
    if (value === void 0) setFilled(input.current?.value || "");
  });
  return /* @__PURE__ */ React2.createElement("textarea", { rows: 4, ref: input, className: cx("lu-textarea", className), "data-filled": filled, value, defaultValue, onChange: (e) => {
    setFilled(e.target.value);
    onValueChange?.(e.target.value);
    onChange?.(e);
  }, ...props });
});
var TextArea = /* @__PURE__ */ forwardRef(function TextArea2({ label, hint, error, id, required, className, ...props }, ref) {
  return /* @__PURE__ */ React2.createElement(Field, { ...{ label, hint, error, id, required } }, /* @__PURE__ */ React2.createElement(TextAreaControl, { ref, className, ...props }));
});
function optionEntries(options, children) {
  if (!children) return options.map((option) => typeof option === "string" ? { value: option, label: option } : option);
  const result = [];
  React2.Children.forEach(children, (child) => {
    if (!React2.isValidElement(child)) return;
    if (child.type === "optgroup") result.push(...optionEntries([], child.props.children));
    else if (child.type === "option") result.push({ value: String(child.props.value ?? child.props.children), label: child.props.children, disabled: child.props.disabled });
  });
  return result;
}
var SelectControl = /* @__PURE__ */ forwardRef(function SelectControl2({ options = [], children, className, value, defaultValue, onChange, onValueChange, placeholder, icon, multiple = false, size, name, id, disabled = false, required, defaultOpen = false, previewOpen = false, ...props }, ref) {
  const select = React2.useRef(null), root = React2.useRef(null), trigger = React2.useRef(null);
  const menuId = useId();
  const entries = optionEntries(options, children);
  const first = entries.find((option) => !option.disabled)?.value;
  const [localValue, setLocalValue] = useState(defaultValue ?? (placeholder ? "" : first ?? ""));
  const actualValue = String(value ?? localValue);
  const selectedEntry = entries.find((option) => String(option.value) === actualValue);
  const [open, setOpen] = useState(defaultOpen && !disabled), [active, setActive] = useState(-1);
  useMenuPlacement(root, trigger, open, ".lu-select-menu", { matchWidth: true, previewOpen });
  React2.useImperativeHandle(ref, () => select.current);
  const selected = Boolean(actualValue);
  useFormReset(select, () => {
    if (value === void 0) setLocalValue(defaultValue ?? (placeholder ? "" : first ?? ""));
  });
  const nativeOptions = children || entries.map((option) => /* @__PURE__ */ React2.createElement("option", { key: option.value, value: option.value, disabled: option.disabled }, option.label));
  useEffect2(() => {
    if (!open || previewOpen) return;
    const handler = (e) => {
      if (root.current && !root.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("pointerdown", handler);
    return () => document.removeEventListener("pointerdown", handler);
  }, [open, previewOpen]);
  useEffect2(() => {
    if (disabled) setOpen(false);
  }, [disabled]);
  useEffect2(() => {
    if (open && active >= 0) document.getElementById(menuId + "-" + active)?.scrollIntoView({ block: "nearest" });
  }, [open, active, menuId]);
  function nextEnabled(start, direction) {
    for (let i = start + direction; i >= 0 && i < entries.length; i += direction) if (!entries[i].disabled) return i;
    return start;
  }
  function show(direction = 1) {
    const index = entries.findIndex((option) => String(option.value) === actualValue && !option.disabled);
    setActive(index >= 0 ? index : nextEnabled(direction > 0 ? -1 : entries.length, direction));
    setOpen(true);
  }
  function choose(index) {
    const option = entries[index];
    if (!option || option.disabled) return;
    const next = String(option.value);
    if (select.current && select.current.value !== next) {
      select.current.value = next;
      select.current.dispatchEvent(new Event("change", { bubbles: true }));
    }
    if (value === void 0) setLocalValue(next);
    setOpen(false);
    trigger.current?.focus();
  }
  function handleKeys(e) {
    if (["ArrowDown", "ArrowUp", "Home", "End"].includes(e.key)) {
      e.preventDefault();
      if (!open) {
        show(e.key === "ArrowUp" || e.key === "End" ? -1 : 1);
        if (e.key !== "Home" && e.key !== "End") return;
      }
      if (e.key === "Home") setActive(nextEnabled(-1, 1));
      else if (e.key === "End") setActive(nextEnabled(entries.length, -1));
      else setActive((index) => nextEnabled(index, e.key === "ArrowUp" ? -1 : 1));
    } else if (e.key === "Escape" && open) {
      e.preventDefault();
      setOpen(false);
    } else if ((e.key === "Enter" || e.key === " ") && open) {
      e.preventDefault();
      choose(active);
    } else if (e.key === "Tab") setOpen(false);
  }
  function nativeChange(e) {
    if (value === void 0) setLocalValue(e.target.value);
    onValueChange?.(e.target.value);
    onChange?.(e);
  }
  if (multiple || size > 1) return /* @__PURE__ */ React2.createElement("div", { className: cx("lu-select-trigger", className), "data-selected": selected, "data-invalid": Boolean(props["aria-invalid"]) }, /* @__PURE__ */ React2.createElement("select", { className: "lu-select-native", ref: select, id, name, value, defaultValue, multiple, size, disabled, required, onChange: nativeChange, ...props }, nativeOptions));
  return /* @__PURE__ */ React2.createElement("div", { className: cx("lu-select-trigger", className), "data-selected": selected, "data-invalid": Boolean(props["aria-invalid"]), ref: root, "data-open": open }, /* @__PURE__ */ React2.createElement("select", { className: "lu-select-hidden", ref: select, name, value: actualValue, tabIndex: -1, "aria-hidden": "true", disabled, required, onChange: nativeChange, onInvalid: () => trigger.current?.focus() }, placeholder && /* @__PURE__ */ React2.createElement("option", { value: "" }, placeholder), nativeOptions), /* @__PURE__ */ React2.createElement(
    "button",
    {
      type: "button",
      role: "combobox",
      id,
      ref: trigger,
      className: "lu-select-button",
      "aria-haspopup": "listbox",
      "aria-expanded": open,
      "aria-controls": open ? menuId : void 0,
      "aria-activedescendant": open && active >= 0 ? menuId + "-" + active : void 0,
      "aria-invalid": props["aria-invalid"],
      "aria-describedby": props["aria-describedby"],
      "aria-label": props["aria-label"],
      "aria-labelledby": props["aria-labelledby"],
      "aria-required": required,
      onFocus: props.onFocus,
      onBlur: props.onBlur,
      disabled,
      onKeyDown: handleKeys,
      onClick: () => open ? setOpen(false) : show()
    },
    /* @__PURE__ */ React2.createElement("span", { className: "lu-select-content" }, selectedEntry?.avatar ? /* @__PURE__ */ React2.createElement(Avatar, { ...selectedEntry.avatar, size: 20 }) : (selectedEntry?.icon || icon) && /* @__PURE__ */ React2.createElement(Icon, { name: selectedEntry?.icon || icon, size: 20 }), /* @__PURE__ */ React2.createElement("span", { className: "lu-select-value", "data-placeholder": !selected }, selectedEntry?.label ?? placeholder ?? "")),
    /* @__PURE__ */ React2.createElement(Icon, { name: "ChevronDown", size: 20, className: "lu-select-chevron" })
  ), open && /* @__PURE__ */ React2.createElement("div", { className: "lu-select-menu", id: menuId, role: "listbox", "aria-labelledby": id }, entries.map((option, index) => /* @__PURE__ */ React2.createElement("button", { type: "button", role: "option", id: menuId + "-" + index, "aria-selected": String(option.value) === actualValue, "data-active": index === active, key: option.value, tabIndex: -1, disabled: option.disabled, onPointerMove: () => {
    if (!option.disabled) setActive(index);
  }, onMouseDown: (e) => e.preventDefault(), onClick: () => choose(index) }, option.avatar && /* @__PURE__ */ React2.createElement(Avatar, { ...option.avatar, size: 20 }), option.icon && /* @__PURE__ */ React2.createElement(Icon, { name: option.icon, size: 20 }), /* @__PURE__ */ React2.createElement("span", null, option.label), String(option.value) === actualValue && /* @__PURE__ */ React2.createElement(Icon, { name: "Check", size: 20, className: "lu-select-check" })))));
});
var Select = /* @__PURE__ */ forwardRef(function Select2({ label, hint, error, id, required, options = [], children, className, ...props }, ref) {
  return /* @__PURE__ */ React2.createElement(Field, { ...{ label, hint, error, id, required } }, /* @__PURE__ */ React2.createElement(SelectControl, { ref, options, className, ...props }, children));
});
function checkedProps({ onCheckedChange, onChange, ...props }) {
  return { ...props, onChange: onCheckedChange ? (event) => {
    onCheckedChange(event.target.checked);
    onChange?.(event);
  } : onChange };
}
var Control = /* @__PURE__ */ forwardRef(function Control2({ type, children, className, helpText, labelPosition = "right", indeterminate = false, ...props }, ref) {
  const input = React2.useRef(null);
  const mixed = type === "checkbox" && indeterminate;
  React2.useImperativeHandle(ref, () => input.current);
  React2.useLayoutEffect(() => {
    if (input.current) input.current.indeterminate = mixed;
  }, [mixed, props.checked]);
  return /* @__PURE__ */ React2.createElement("label", { className: cx("lu-control", className), "data-label-position": labelPosition }, /* @__PURE__ */ React2.createElement("input", { type, ref: input, ...checkedProps(props), "aria-checked": mixed ? "mixed" : props["aria-checked"] }), type === "checkbox" ? /* @__PURE__ */ React2.createElement("span", { className: "lu-check" }, /* @__PURE__ */ React2.createElement(Icon, { name: mixed ? "Minus" : "Check", size: 14 })) : /* @__PURE__ */ React2.createElement("span", { className: "lu-radio" }), (children || helpText) && /* @__PURE__ */ React2.createElement("span", { className: "lu-control-copy" }, children && /* @__PURE__ */ React2.createElement("span", { className: "lu-control-label" }, children), helpText && /* @__PURE__ */ React2.createElement("small", null, helpText)));
});
var Checkbox = /* @__PURE__ */ forwardRef((props, ref) => /* @__PURE__ */ React2.createElement(Control, { ...props, ref, type: "checkbox" }));
var Radio = /* @__PURE__ */ forwardRef((props, ref) => /* @__PURE__ */ React2.createElement(Control, { ...props, ref, type: "radio" }));
var Toggle = /* @__PURE__ */ forwardRef(function Toggle2({ children, className, variant = "simple", labelPosition = "right", helpText, ...props }, ref) {
  return /* @__PURE__ */ React2.createElement("label", { className: cx("lu-control lu-toggle", className), "data-label-position": labelPosition }, /* @__PURE__ */ React2.createElement("input", { type: "checkbox", role: "switch", ref, ...checkedProps(props) }), /* @__PURE__ */ React2.createElement("span", { className: "lu-switch", "data-variant": variant }, /* @__PURE__ */ React2.createElement("span", null, variant === "with-icon" && /* @__PURE__ */ React2.createElement(Icon, { name: "Check", size: 12 })), variant === "with-text" && /* @__PURE__ */ React2.createElement("span", { className: "lu-switch-caption", "aria-hidden": "true" })), (children || helpText) && /* @__PURE__ */ React2.createElement("span", { className: "lu-control-copy" }, children, helpText && /* @__PURE__ */ React2.createElement("small", null, helpText)));
});
function ProgressBar({ value = 0, max = 100, label, showValue = false, tooltip = "none", ...props }) {
  const percent = max > 0 ? Math.max(0, Math.min(100, value / max * 100)) : 0;
  return /* @__PURE__ */ React2.createElement("div", { className: "lu-progress", "data-tooltip": tooltip, ...props }, (label || showValue) && /* @__PURE__ */ React2.createElement("div", null, /* @__PURE__ */ React2.createElement("span", null, label), showValue && /* @__PURE__ */ React2.createElement("span", null, Math.round(percent), "%")), /* @__PURE__ */ React2.createElement("div", { className: "lu-progress-track" }, /* @__PURE__ */ React2.createElement("progress", { value, max, "aria-label": label || "Progress" }), tooltip !== "none" && /* @__PURE__ */ React2.createElement("span", { className: "lu-progress-tip", style: { "--lu-progress-position": percent + "%" } }, Math.round(percent), "%", /* @__PURE__ */ React2.createElement(SourceGlyph, { name: "tooltip-horizontal", size: 32, className: "lu-progress-tip-tail" }))));
}
function TagRemoveIcon() {
  const icon = removeIcon;
  return /* @__PURE__ */ React2.createElement("svg", { "aria-hidden": "true", focusable: "false", width: "16", height: "16", viewBox: icon.viewBox }, /* @__PURE__ */ React2.createElement("path", { fill: "currentColor", transform: icon.transform, d: icon.path }));
}
function Tag({ children, onRemove, tone = "default", color, size = "md", selected = false, borderless = false, icon, avatar, removable = Boolean(onRemove), removeDisabled = false, removeLabel = "Remove tag", className, ...props }) {
  if (size === "xs") size = "sm";
  const tagColor = normalizeColor(color, tone);
  const leading = avatar ? "avatar" : icon ? "icon" : "none";
  const layout = layouts[size + "/" + leading + "/" + removable];
  const removeColor = selected ? "on color" : tagColor;
  return /* @__PURE__ */ React2.createElement("span", { className: cx("lu-tag", className), "data-size": size, "data-color": tagColor, "data-tone": tone, "data-selected": selected, "data-borderless": selected || borderless, "data-leading": leading, "data-removable": removable, ...props }, /* @__PURE__ */ React2.createElement("span", { className: "lu-tag-content" }, leading === "avatar" ? /* @__PURE__ */ React2.createElement(Avatar, { ...avatar, size: layout.leadingSize, className: "lu-tag-avatar" }) : leading === "icon" ? /* @__PURE__ */ React2.createElement(Icon, { name: icon, size: layout.leadingSize, className: "lu-tag-icon" }) : null, /* @__PURE__ */ React2.createElement("span", { className: "lu-tag-label" }, children)), removable && /* @__PURE__ */ React2.createElement("button", { className: "lu-tag-remove", "data-size": size, "data-remove-color": removeColor, type: "button", "aria-label": removeLabel, disabled: removeDisabled, onClick: onRemove }, /* @__PURE__ */ React2.createElement(TagRemoveIcon, null)));
}
function Tooltip({ children, content, description, position = "top-center", open, disabled = false, triggerLabel = "More information" }) {
  const id = useId();
  const [dismissed, setDismissed] = useState(false);
  const rich = description != null && description !== false;
  const side = position === "left-center" || position === "right-center";
  const interactive = React2.isValidElement(children) && ([Button, IconButton, "button", "a", "input", "select", "textarea"].includes(children.type) || children.props.tabIndex != null);
  const trigger = children == null ? /* @__PURE__ */ React2.createElement("button", { type: "button", className: "lu-tooltip-trigger", "aria-label": triggerLabel, "aria-describedby": id, disabled }, /* @__PURE__ */ React2.createElement(SourceGlyph, { name: "tooltip-trigger", size: 20 })) : interactive ? React2.cloneElement(children, { "aria-describedby": [children.props["aria-describedby"], id].filter(Boolean).join(" ") }) : children;
  return /* @__PURE__ */ React2.createElement("span", { className: "lu-tooltip", "data-position": position, "data-rich": rich, "data-open": open, "data-disabled": disabled, "data-dismissed": dismissed, tabIndex: children != null && !interactive && !disabled ? 0 : void 0, "aria-describedby": children != null && !interactive ? id : void 0, onMouseEnter: () => setDismissed(false), onFocus: () => setDismissed(false), onKeyDown: (e) => {
    if (e.key === "Escape") setDismissed(true);
  } }, trigger, /* @__PURE__ */ React2.createElement("span", { role: "tooltip", id }, /* @__PURE__ */ React2.createElement("span", { className: "lu-tooltip-body" }, /* @__PURE__ */ React2.createElement(Text, { variant: "body-xs-medium", className: "lu-tooltip-heading" }, content), rich && /* @__PURE__ */ React2.createElement(Text, { variant: "body-xs", className: "lu-tooltip-description" }, description)), /* @__PURE__ */ React2.createElement("span", { className: "lu-tooltip-tail" }, /* @__PURE__ */ React2.createElement(SourceGlyph, { name: "tooltip-" + (side ? "vertical" : "horizontal"), size: 32 }))));
}
function Tabs({ items, value, defaultValue, onChange, disabled = false, variant = "secondary-button", panel = true, fullWidth = false, className, ...props }) {
  const [active, setActive] = useState(defaultValue);
  const enabled = items.filter((item) => !item.disabled);
  const selected = value ?? (enabled.some((item) => item.value === active) ? active : enabled[0]?.value);
  function select(next) {
    setActive(next);
    onChange?.(next);
  }
  function keyDown(e, index) {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key) || !enabled.length) return;
    e.preventDefault();
    const current = enabled.indexOf(items[index]);
    const direction = e.key === "ArrowLeft" ? -1 : 1;
    const next = e.key === "Home" ? 0 : e.key === "End" ? enabled.length - 1 : (current + direction + enabled.length) % enabled.length;
    e.currentTarget.parentElement.querySelectorAll("[role=tab]:not(:disabled)")[next]?.focus();
    select(enabled[next].value);
  }
  return /* @__PURE__ */ React2.createElement("div", { className: cx("lu-tabs", className), role: "tablist", "data-variant": variant, "data-panel": panel && variant === "secondary-button", "data-full-width": fullWidth, ...props }, items.map((item, index) => /* @__PURE__ */ React2.createElement("button", { key: item.value, id: item.tabId, "aria-controls": item.panelId, type: "button", role: "tab", disabled: disabled || item.disabled, "aria-selected": selected === item.value, tabIndex: selected === item.value ? 0 : -1, onClick: () => select(item.value), onKeyDown: (e) => keyDown(e, index) }, item.icon && /* @__PURE__ */ React2.createElement(Icon, { name: item.icon, size: 16 }), " ", item.label)));
}
var toneIcon = { info: "CircleInformation", success: "CircleCheck", warning: "TriangleExclamation", critical: "CircleExclamation", default: "CircleInformation" };
function Alert({ title, children, tone = "info", color, borderless = false, onClose, actions, ...props }) {
  const alertColor = normalizeColor(color, tone);
  return /* @__PURE__ */ React2.createElement("div", { role: "status", className: "lu-alert", "data-tone": tone, "data-color": alertColor, "data-borderless": borderless, "data-dismissable": Boolean(onClose), "data-description": Boolean(children), ...props }, /* @__PURE__ */ React2.createElement(Icon, { name: toneIcon[alertColor] || "CircleInformation", size: 20, className: "lu-alert-icon" }), /* @__PURE__ */ React2.createElement("div", { className: "lu-alert-content" }, /* @__PURE__ */ React2.createElement("div", { className: "lu-alert-text" }, title && /* @__PURE__ */ React2.createElement("strong", null, title), children && /* @__PURE__ */ React2.createElement("div", null, children)), actions && /* @__PURE__ */ React2.createElement("div", { className: "lu-alert-actions" }, actions)), onClose && /* @__PURE__ */ React2.createElement(CloseButton, { color: alertColor, className: "lu-alert-close", onClick: onClose }));
}
function Accordion({ items, underline = false, borderless = false, ...props }) {
  return /* @__PURE__ */ React2.createElement("div", { className: "lu-accordion", "data-underline": underline, "data-borderless": borderless, ...props }, items.map((item, i) => /* @__PURE__ */ React2.createElement("details", { key: item.id ?? i, open: item.open }, /* @__PURE__ */ React2.createElement("summary", null, item.title, /* @__PURE__ */ React2.createElement("span", { className: "lu-accordion-indicator" }, /* @__PURE__ */ React2.createElement(Icon, { name: "Minus", size: 24 }), /* @__PURE__ */ React2.createElement(Icon, { name: "Plus", size: 24 }))), /* @__PURE__ */ React2.createElement("div", { className: "lu-accordion-panel" }, /* @__PURE__ */ React2.createElement("div", null, item.content)))));
}
function Breadcrumb({ items, padding = false, borderless = true, ...props }) {
  return /* @__PURE__ */ React2.createElement("nav", { "aria-label": "Breadcrumb", className: "lu-breadcrumb", "data-padding": padding, "data-borderless": borderless, ...props }, items.map((item, i) => {
    const current = item.current ?? i === items.length - 1;
    const home = item.icon === "home" || item.home;
    const kind = home ? "home" : "link";
    const text = home ? /* @__PURE__ */ React2.createElement(SourceGlyph, { name: "home", size: 20 }) : /* @__PURE__ */ React2.createElement(React2.Fragment, null, item.icon && /* @__PURE__ */ React2.createElement(Icon, { name: item.icon, size: 20 }), /* @__PURE__ */ React2.createElement("span", null, item.label));
    const attributes = { className: "lu-breadcrumb-item", "data-kind": kind, "data-current": current, "aria-current": current ? "page" : void 0, "aria-label": home ? item.label : void 0 };
    return /* @__PURE__ */ React2.createElement(React2.Fragment, { key: item.id || i }, i > 0 && /* @__PURE__ */ React2.createElement("span", { className: "lu-breadcrumb-separator", "aria-hidden": "true" }, /* @__PURE__ */ React2.createElement(SourceGlyph, { name: "slash", size: 20 })), item.href && !current ? /* @__PURE__ */ React2.createElement("a", { href: item.href, ...attributes }, text) : item.onClick ? /* @__PURE__ */ React2.createElement("button", { type: "button", onClick: item.onClick, ...attributes }, text) : /* @__PURE__ */ React2.createElement("span", { role: home ? "img" : void 0, ...attributes }, text));
  }));
}
function DatePickerMenu({ value = "", endValue = "", range = false, breakpoint = "desktop", compact = true, min, max, onApply, onCancel, ...props }) {
  const [picker, setPicker] = useState(null);
  const headings = React2.useRef([]);
  const monthsId = useId();
  function closeMonths() {
    setPicker(null);
    headings.current[picker.index]?.focus({ preventScroll: true });
  }
  const available = (year, month2) => !(min && dateKey(new Date(year, month2 + 1, 0)) < min || max && dateKey(new Date(year, month2, 1)) > max);
  const [start, setStart] = useState(value);
  const [end, setEnd] = useState(endValue);
  function initialMonth() {
    const parsed = value ? /* @__PURE__ */ new Date(value + "T12:00:00") : /* @__PURE__ */ new Date();
    const d = Number.isNaN(parsed.getTime()) ? /* @__PURE__ */ new Date() : parsed;
    return new Date(d.getFullYear(), d.getMonth(), 1);
  }
  const [month, setMonth] = useState(initialMonth);
  function cancel() {
    setPicker(null);
    setStart(value);
    setEnd(endValue);
    setMonth(initialMonth());
    onCancel?.();
  }
  const dateKey = (date) => date.getFullYear() + "-" + String(date.getMonth() + 1).padStart(2, "0") + "-" + String(date.getDate()).padStart(2, "0");
  const today = dateKey(/* @__PURE__ */ new Date());
  const changeMonth = (offset) => {
    setPicker(null);
    setMonth((m) => new Date(m.getFullYear(), m.getMonth() + offset, 1));
  };
  const choose = (key) => {
    setPicker(null);
    if (!range) {
      setStart(key);
      return;
    }
    if (!start || end) {
      setStart(key);
      setEnd("");
      return;
    }
    if (key < start) {
      setEnd(start);
      setStart(key);
    } else setEnd(key);
  };
  const renderMonth = (date, index) => {
    const first = new Date(date.getFullYear(), date.getMonth(), 1);
    const startOffset = first.getDay();
    const picking = picker?.index === index;
    const year = picking ? picker.year : date.getFullYear();
    const title = date.toLocaleDateString("en-US", { month: "long", year: "numeric" });
    const move2 = (offset) => picking ? setPicker({ index, year: year + offset }) : changeMonth(offset);
    return /* @__PURE__ */ React2.createElement("div", { className: "lu-datepicker-month", key: index, onKeyDown: (e) => {
      if (picking && e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        closeMonths();
      }
    } }, /* @__PURE__ */ React2.createElement("div", { className: "lu-datepicker-month-heading" }, /* @__PURE__ */ React2.createElement(IconButton, { icon: "ChevronLeft", label: picking ? "Previous year" : "Previous month", size: "sm", variant: "ghost-secondary", onClick: () => move2(-1) }), /* @__PURE__ */ React2.createElement(
      "button",
      {
        type: "button",
        className: "lu-datepicker-title",
        ref: (el) => {
          headings.current[index] = el;
        },
        "aria-expanded": picking,
        "aria-controls": picking ? monthsId : void 0,
        onClick: () => picking ? closeMonths() : setPicker({ index, year })
      },
      /* @__PURE__ */ React2.createElement(Text, { variant: "body-md-medium" }, picking ? year : title),
      /* @__PURE__ */ React2.createElement(Icon, { name: "ChevronDown", size: 16 })
    ), /* @__PURE__ */ React2.createElement(IconButton, { icon: "ChevronRight", label: picking ? "Next year" : "Next month", size: "sm", variant: "ghost-secondary", onClick: () => move2(1) })), picking ? /* @__PURE__ */ React2.createElement("div", { className: "lu-datepicker-options", role: "group", id: monthsId, "aria-label": "Choose month for " + year, onKeyDown: (e) => {
      const offset = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -3, ArrowDown: 3 }[e.key];
      if (!offset) return;
      e.preventDefault();
      const buttons = [...e.currentTarget.children];
      buttons[buttons.indexOf(e.target) + offset]?.focus();
    } }, Array.from({ length: 12 }, (_, i) => {
      const d = new Date(year, i, 1);
      return /* @__PURE__ */ React2.createElement(
        "button",
        {
          key: i,
          type: "button",
          disabled: !available(year, i),
          "aria-pressed": year === date.getFullYear() && i === date.getMonth(),
          "aria-label": d.toLocaleDateString("en-US", { month: "long", year: "numeric" }),
          onClick: () => {
            setMonth(new Date(year, i - index, 1));
            closeMonths();
          }
        },
        d.toLocaleDateString("en-US", { month: "short" })
      );
    })) : /* @__PURE__ */ React2.createElement(React2.Fragment, null, range && !compact && breakpoint === "mobile" && /* @__PURE__ */ React2.createElement("div", { className: "lu-datepicker-years" }, [-1, 0, 1].map((offset) => /* @__PURE__ */ React2.createElement("button", { type: "button", key: offset, className: "lu-datepicker-year", "data-current": offset === 0, "data-selected": false, onClick: () => setMonth((m) => new Date(m.getFullYear() + offset, m.getMonth(), 1)) }, date.getFullYear() + offset))), /* @__PURE__ */ React2.createElement("div", { className: "lu-datepicker-calendar" }, /* @__PURE__ */ React2.createElement("div", { className: "lu-datepicker-week" }, ["S", "M", "T", "W", "T", "F", "S"].map((day, i) => /* @__PURE__ */ React2.createElement("span", { key: i, className: "lu-datepicker-weekday" }, day))), Array.from({ length: 6 }, (_, week) => /* @__PURE__ */ React2.createElement("div", { className: "lu-datepicker-week", key: week }, Array.from({ length: 7 }, (_2, day) => {
      const d = new Date(first.getFullYear(), first.getMonth(), 1 - startOffset + week * 7 + day);
      const key = dateKey(d), other = d.getMonth() !== first.getMonth(), disabled = other || Boolean(min && key < min || max && key > max);
      const isSelected = key === start || Boolean(range && end && key >= start && key <= end);
      const position = isSelected && range && end ? start === end ? "none" : key === start ? "left" : key === end ? "right" : "middle" : "none";
      const type = isSelected ? "active" : key === today ? "today" : "inactive";
      return /* @__PURE__ */ React2.createElement("button", { key, type: "button", className: "lu-datepicker-day", "data-day-type": type, "data-position": type === "inactive" ? "left" : position, "data-other-month": other, "aria-label": d.toLocaleDateString("en-US", { dateStyle: "full" }), "aria-pressed": isSelected, "aria-current": key === today ? "date" : void 0, disabled, onClick: () => choose(key), onKeyDown: (e) => {
        const delta = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key];
        if (delta) {
          e.preventDefault();
          const buttons = [...e.currentTarget.closest(".lu-datepicker-calendar").querySelectorAll(".lu-datepicker-day")];
          const next = buttons[buttons.indexOf(e.currentTarget) + delta];
          next && !next.disabled && next.focus();
        }
      } }, d.getDate());
    }))))));
  };
  return /* @__PURE__ */ React2.createElement("div", { className: "lu-datepicker-menu", "data-compact": compact, "data-range": range, "data-breakpoint": breakpoint, ...props }, /* @__PURE__ */ React2.createElement("div", { className: "lu-datepicker-months" }, renderMonth(month, 0), range && (compact || breakpoint === "desktop") && /* @__PURE__ */ React2.createElement(React2.Fragment, null, renderMonth(new Date(month.getFullYear(), month.getMonth() + 1, 1), 1))), /* @__PURE__ */ React2.createElement("div", { className: "lu-datepicker-actions" }, /* @__PURE__ */ React2.createElement(Button, { variant: "secondary", size: compact ? "sm" : "lg", onClick: cancel }, "Cancel"), /* @__PURE__ */ React2.createElement(Button, { size: compact ? "sm" : "lg", disabled: !start || range && !end, onClick: () => {
    setPicker(null);
    onApply?.(start, range ? end : void 0);
  } }, "Apply")));
}
function Datepicker({ label = "Date", value, defaultValue = "", endValue, defaultEndValue = "", range = false, breakpoint = "desktop", trigger = "input", compact = true, placement = "auto", name, id, disabled = false, required, min, max, hint, error, onChange, onValueChange, onRangeChange, ...props }) {
  const [localValue, setLocalValue] = useState(String(defaultValue || ""));
  const [localEnd, setLocalEnd] = useState(defaultEndValue);
  const current = String(value ?? localValue), currentEnd = endValue ?? localEnd;
  const [open, setOpen] = useState(false), [align, setAlign] = useState("start");
  const root = React2.useRef(null), input = React2.useRef(null), field = React2.useRef(null);
  useMenuPlacement(root, root, open, ".lu-datepicker-popup", { align, placement });
  const popupId = useId();
  useFormReset(input, () => {
    if (value === void 0) setLocalValue(String(defaultValue || ""));
    if (endValue === void 0) setLocalEnd(defaultEndValue);
    setOpen(false);
  });
  const close = () => {
    setOpen(false);
    field.current?.focus();
  };
  function show() {
    if (disabled) return;
    const rect = root.current.getBoundingClientRect();
    const width = range && breakpoint === "desktop" ? compact ? 561 : 641 : compact ? 280 : 320;
    setAlign(rect.left + width > window.innerWidth - 16 && rect.right - width >= 16 ? "end" : "start");
    setOpen((v) => !v);
  }
  useEffect2(() => {
    const outside = (e) => {
      if (root.current && !root.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, []);
  useEffect2(() => {
    if (disabled) setOpen(false);
  }, [disabled]);
  const display = (v) => v ? v.split("-").reverse().join(range ? "/" : " / ") : "";
  const apply = (next, last) => {
    if (value === void 0) setLocalValue(next);
    if (endValue === void 0) setLocalEnd(last || "");
    if (input.current && input.current.value !== next) {
      Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set.call(input.current, next);
      input.current.dispatchEvent(new Event("change", { bubbles: true }));
    }
    onValueChange?.(next);
    if (range) onRangeChange?.({ start: next, end: last });
    close();
  };
  const formatted = display(current) + (range && currentEnd ? " \u2013 " + display(currentEnd) : "");
  return /* @__PURE__ */ React2.createElement("div", { className: "lu-datepicker", "data-breakpoint": breakpoint, "data-trigger": trigger, "data-range": range, "data-align": align, ref: root, onKeyDown: (e) => {
    if (e.key === "Escape" && open) {
      e.preventDefault();
      close();
    }
  } }, /* @__PURE__ */ React2.createElement("input", { className: "lu-datepicker-native", ref: input, type: "date", name, value: current, onChange: onChange || (() => {
  }), tabIndex: -1, "aria-hidden": "true", disabled, required, min, max, onInvalid: () => field.current?.focus() }), trigger === "button" ? /* @__PURE__ */ React2.createElement(Button, { ref: field, variant: "secondary", size: "lg", icon: "Calendar", disabled, "aria-expanded": open, "aria-haspopup": "dialog", "aria-controls": open ? popupId : void 0, onClick: show }, formatted || label) : /* @__PURE__ */ React2.createElement(TextInput, { label, hint, error, id, ref: field, icon: "Calendar", placeholder: range ? "DD/MM/YYYY \u2013 DD/MM/YYYY" : "DD / MM / YYYY", role: "combobox", readOnly: true, value: formatted, required, disabled, "aria-haspopup": "dialog", "aria-expanded": open, "aria-controls": open ? popupId : void 0, onClick: show, onKeyDown: (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      show();
    }
  }, ...props }), open && /* @__PURE__ */ React2.createElement("div", { className: "lu-datepicker-popup", id: popupId, role: "dialog", "aria-label": "Choose date" }, /* @__PURE__ */ React2.createElement(DatePickerMenu, { compact, value: current, endValue: currentEnd, range, breakpoint, min, max, onCancel: close, onApply: apply })));
}
function Divider({ children, variant = "label", icon, align = "center", ...props }) {
  return /* @__PURE__ */ React2.createElement("div", { className: "lu-divider", role: "separator", "data-variant": icon ? "icon" : variant, "data-align": align, ...props }, (children || icon) && /* @__PURE__ */ React2.createElement("span", { className: "lu-divider-label" }, icon ? /* @__PURE__ */ React2.createElement(Icon, { name: icon, size: 24 }) : children));
}
function Pagination({ page = 1, count = 5, onChange, breakpoint = "desktop", onlyIcon = true, summary, ...props }) {
  const step = (direction, disabled, label) => /* @__PURE__ */ React2.createElement("button", { type: "button", className: "lu-page-step", "data-icon-only": onlyIcon, disabled, "aria-label": label + " page", onClick: () => onChange?.(page + direction) }, direction < 0 && /* @__PURE__ */ React2.createElement(Icon, { name: "ChevronLeft", size: 20 }), !onlyIcon && /* @__PURE__ */ React2.createElement("span", null, label), direction > 0 && /* @__PURE__ */ React2.createElement(Icon, { name: "ChevronRight", size: 20 }));
  return /* @__PURE__ */ React2.createElement("nav", { className: "lu-pagination", "aria-label": "Pagination", "data-breakpoint": breakpoint, ...props }, summary && /* @__PURE__ */ React2.createElement("span", { className: "lu-page-summary" }, summary), /* @__PURE__ */ React2.createElement("span", { className: "lu-page-group" }, step(-1, page === 1, "Previous"), Array.from({ length: count }, (_, i) => i + 1).map((number) => /* @__PURE__ */ React2.createElement("button", { className: "lu-page-number", type: "button", key: number, "data-current": page === number, "aria-current": page === number ? "page" : void 0, onClick: () => onChange?.(number) }, /* @__PURE__ */ React2.createElement("span", { className: "lu-page-number-content" }, number))), step(1, page === count, "Next")));
}
function Step({ items, current = 0, size = "md", orientation = "horizontal", text = true, onChange, ...props }) {
  const root = React2.useRef(null);
  const [compact, setCompact] = useState(false);
  const layout = stepLayouts[size + "/" + orientation + "/" + text];
  const minimumItemWidth = text ? 128 : (layout?.circle ?? 32) + 16;
  React2.useLayoutEffect(() => {
    const element = root.current;
    if (!element) return;
    const measure = () => setCompact(orientation === "vertical" && items.length > 1 && element.clientWidth < items.length * minimumItemWidth);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, [orientation, items.length, minimumItemWidth]);
  const visibleIndex = Math.min(Math.max(current, 0), items.length - 1);
  return /* @__PURE__ */ React2.createElement("ol", { className: "lu-steps", "data-size": size, "data-orientation": orientation, "data-text": text, "data-compact": compact, ref: root, ...props }, items.map((item, i) => {
    if (compact && i !== visibleIndex) return null;
    const complete = i < current, currentStep = i === current;
    const title = React2.isValidElement(item) || typeof item !== "object" ? item : item?.title;
    const description = !React2.isValidElement(item) && typeof item === "object" ? item?.description : void 0;
    const Element = onChange ? "button" : "div";
    return /* @__PURE__ */ React2.createElement("li", { key: compact ? "compact" : item?.id ?? i, "data-current": currentStep, "data-complete": complete, "aria-current": currentStep ? "step" : void 0 }, !compact && i < items.length - 1 && /* @__PURE__ */ React2.createElement("span", { className: "lu-step-connector", "data-complete": complete, "aria-hidden": "true" }), /* @__PURE__ */ React2.createElement(Element, { className: "lu-step-item", ...onChange ? { type: "button", onClick: () => onChange(i), "aria-label": (compact ? "Step " + (i + 1) + " of " + items.length + ", " : "") + (typeof title === "string" ? title : "Step " + (i + 1)) } : {} }, /* @__PURE__ */ React2.createElement("span", { className: "lu-step-circle" }, complete ? /* @__PURE__ */ React2.createElement(SourceGlyph, { name: "check", size: size === "lg" ? 20 : size === "md" ? 16 : 12, className: "lu-step-check" }) : /* @__PURE__ */ React2.createElement("span", { className: "lu-step-number" }, i + 1)), (text || compact) && /* @__PURE__ */ React2.createElement("span", { className: "lu-step-text" }, compact && /* @__PURE__ */ React2.createElement("span", { className: "lu-step-progress" }, "Step ", i + 1, " of ", items.length), text && /* @__PURE__ */ React2.createElement(React2.Fragment, null, /* @__PURE__ */ React2.createElement("span", { className: "lu-step-title" }, title), description && /* @__PURE__ */ React2.createElement("small", { className: "lu-step-detail" }, description)))), compact && onChange && i === visibleIndex && /* @__PURE__ */ React2.createElement("span", { className: "lu-step-actions" }, /* @__PURE__ */ React2.createElement(IconButton, { size: "sm", variant: "ghost-secondary", icon: "ChevronLeft", label: "Previous step", disabled: i === 0, onClick: () => onChange(i - 1) }), /* @__PURE__ */ React2.createElement(IconButton, { size: "sm", variant: "ghost-secondary", icon: "ChevronRight", label: "Next step", disabled: i === items.length - 1, onClick: () => onChange(i + 1) })));
  }));
}
function Menu({ items = [], sections, heading, onSelect, ...props }) {
  const groups = sections || [{ items }];
  return /* @__PURE__ */ React2.createElement("div", { className: "lu-menu", role: "menu", onKeyDown: (e) => {
    if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(e.key)) return;
    const enabled = [...e.currentTarget.querySelectorAll("[role=menuitem]:not(:disabled)")];
    if (!enabled.length) return;
    e.preventDefault();
    const index = enabled.indexOf(document.activeElement);
    const next = e.key === "Home" ? 0 : e.key === "End" ? enabled.length - 1 : (index + (e.key === "ArrowDown" ? 1 : -1) + enabled.length) % enabled.length;
    enabled[next]?.focus();
  }, ...props }, heading && /* @__PURE__ */ React2.createElement(React2.Fragment, null, /* @__PURE__ */ React2.createElement("div", { className: "lu-menu-heading lu-menu-main-heading" }, typeof heading === "object" && !React2.isValidElement(heading) && heading.avatar ? /* @__PURE__ */ React2.createElement(React2.Fragment, null, /* @__PURE__ */ React2.createElement(Avatar, { size: 24, ...heading.avatar }), /* @__PURE__ */ React2.createElement("span", null, heading.label)) : heading), /* @__PURE__ */ React2.createElement("div", { className: "lu-menu-divider", role: "separator" })), groups.map((group, index) => /* @__PURE__ */ React2.createElement(React2.Fragment, { key: group.id || index }, index > 0 && /* @__PURE__ */ React2.createElement("div", { className: "lu-menu-divider", role: "separator" }), group.label && /* @__PURE__ */ React2.createElement("div", { className: "lu-menu-heading" }, group.label), group.items.map((item) => /* @__PURE__ */ React2.createElement("button", { key: item.value || item.label, type: "button", role: "menuitem", "data-critical": Boolean(item.critical), disabled: item.disabled, onClick: () => {
    item.onClick?.();
    onSelect?.(item.value || item.label);
  } }, item.icon && /* @__PURE__ */ React2.createElement(Icon, { name: item.icon, size: 20 }), /* @__PURE__ */ React2.createElement("span", { className: "lu-menu-text" }, /* @__PURE__ */ React2.createElement("span", null, item.label), item.description && /* @__PURE__ */ React2.createElement("small", null, item.description)), item.endIcon && /* @__PURE__ */ React2.createElement(Icon, { name: item.endIcon, size: 20 }), item.shortcut && /* @__PURE__ */ React2.createElement("span", { className: "lu-menu-shortcut" }, item.shortcut), item.badge && /* @__PURE__ */ React2.createElement(Badge, { size: "sm" }, item.badge))))));
}
function Dropdown({ label = "Options", items, sections, heading, type = "button", icon = "DotsHorizontal", avatar = { name: "User" }, defaultOpen = false, open: controlledOpen, onOpenChange, onSelect, disabled = false, previewOpen = false, ...props }) {
  const [localOpen, setLocalOpen] = useState(defaultOpen);
  const open = !disabled && (controlledOpen ?? localOpen);
  function setOpen(next) {
    const value = typeof next === "function" ? next(open) : next;
    if (controlledOpen === void 0) setLocalOpen(value);
    if (value !== open) onOpenChange?.(value);
  }
  const root = React2.useRef(null), trigger = React2.useRef(null), pendingFocus = React2.useRef(null);
  useMenuPlacement(root, trigger, open, ".lu-menu", { align: "end", previewOpen });
  useEffect2(() => {
    if (open && pendingFocus.current) {
      const options = root.current?.querySelectorAll("[role=menuitem]:not(:disabled)");
      const target = pendingFocus.current === "last" ? options?.[options.length - 1] : options?.[0];
      pendingFocus.current = null;
      target?.focus();
    }
  }, [open]);
  useEffect2(() => {
    if (previewOpen || !open) return;
    function outside(e) {
      if (root.current && !root.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [previewOpen, open, onOpenChange]);
  const menuId = useId();
  const triggerProps = { ref: trigger, disabled, "aria-controls": open ? menuId : void 0, className: "lu-dropdown-trigger", "aria-expanded": open, "aria-haspopup": "menu", onClick: () => setOpen((v) => !v), onKeyDown: (e) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      pendingFocus.current = e.key === "ArrowUp" ? "last" : "first";
      if (!open) setOpen(true);
      else {
        const options = root.current?.querySelectorAll("[role=menuitem]:not(:disabled)");
        (pendingFocus.current === "last" ? options?.[options.length - 1] : options?.[0])?.focus();
        pendingFocus.current = null;
      }
    }
  } };
  function close() {
    setOpen(false);
    trigger.current?.focus();
  }
  return /* @__PURE__ */ React2.createElement("div", { className: "lu-dropdown", "data-type": type, ref: root, onBlur: (e) => {
    if (open && !previewOpen && e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOpen(false);
  }, onKeyDown: (e) => {
    if (e.key === "Escape" && open) {
      e.preventDefault();
      close();
    }
  }, ...props }, type === "icon-button" ? /* @__PURE__ */ React2.createElement(IconButton, { ...triggerProps, icon, label, variant: "secondary", size: "sm" }) : type === "avatar" ? /* @__PURE__ */ React2.createElement("button", { type: "button", "aria-label": label, ...triggerProps }, /* @__PURE__ */ React2.createElement(Avatar, { size: "sm", ...avatar })) : /* @__PURE__ */ React2.createElement(Button, { ...triggerProps, variant: "secondary", endIcon: "ChevronDown" }, label), (open || previewOpen) && /* @__PURE__ */ React2.createElement(
    Menu,
    {
      id: menuId,
      items,
      sections,
      heading,
      onSelect: (value) => {
        close();
        onSelect?.(value);
      },
      inert: !open,
      "aria-hidden": open ? void 0 : true,
      style: open ? void 0 : { visibility: "hidden" }
    }
  ));
}
function FlyoutMenu({ label = "Open flyout", items = [], sections, columns = 1, breakpoint = "desktop", inline = false, onSelect, ...props }) {
  const [open, setOpen] = useState(false);
  const root = React2.useRef(null), trigger = React2.useRef(null);
  useMenuPlacement(root, trigger, open && !inline, ".lu-flyout-menu");
  const groups = sections || Array.from({ length: Math.max(1, Math.min(3, columns)) }, (_, i) => ({ items: items.slice(Math.ceil(items.length / columns) * i, Math.ceil(items.length / columns) * (i + 1)) }));
  const close = () => {
    setOpen(false);
    trigger.current?.focus();
  };
  useEffect2(() => {
    const outside = (e) => {
      if (root.current && !root.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, []);
  const menu = /* @__PURE__ */ React2.createElement("div", { className: "lu-flyout-menu", "data-columns": Math.min(3, groups.length), "data-breakpoint": breakpoint, role: "menu" }, groups.map((group, index) => /* @__PURE__ */ React2.createElement("div", { className: "lu-flyout-column", key: group.id || index }, group.label && /* @__PURE__ */ React2.createElement(Text, { variant: "body-xs-medium", className: "lu-flyout-section-label" }, group.label), group.items.map((item) => /* @__PURE__ */ React2.createElement("button", { type: "button", role: "menuitem", className: "lu-flyout-item", key: item.value || item.label, disabled: item.disabled, "data-description": Boolean(item.description), onClick: () => {
    item.onClick?.();
    onSelect?.(item.value || item.label);
    if (!inline) close();
  } }, item.icon && /* @__PURE__ */ React2.createElement(Icon, { name: item.icon, size: 24, className: "lu-flyout-icon" }), /* @__PURE__ */ React2.createElement("span", { className: "lu-flyout-content" }, /* @__PURE__ */ React2.createElement("span", { className: "lu-flyout-title" }, /* @__PURE__ */ React2.createElement(Text, { variant: "body-md-medium" }, item.label), item.badge && /* @__PURE__ */ React2.createElement(Badge, { size: "md", color: "brand" }, item.badge)), item.description && /* @__PURE__ */ React2.createElement("span", { className: "lu-flyout-description" }, item.description)))))));
  return /* @__PURE__ */ React2.createElement("div", { className: "lu-flyout", "data-inline": inline, ref: root, onKeyDown: (e) => {
    if (e.key === "Escape" && open) {
      close();
      e.preventDefault();
    }
  }, ...props }, !inline && /* @__PURE__ */ React2.createElement(Button, { ref: trigger, variant: "secondary", endIcon: "ChevronDown", "aria-haspopup": "menu", "aria-expanded": open, onClick: () => setOpen((v) => !v) }, label), (inline || open) && menu);
}
function NavigationLink({ item, active, onChange, padding, breakpoint }) {
  const [open, setOpen] = useState(false);
  const root = React2.useRef(null), trigger = React2.useRef(null);
  const menuId = useId(), hasMenu = Boolean(item.items?.length), pendingFocus = React2.useRef(null);
  const current = item.value === active || item.items?.some((option) => option.value === active);
  useMenuPlacement(root, trigger, open && breakpoint === "desktop", ".lu-menu");
  useEffect2(() => {
    if (!open) return;
    if (pendingFocus.current) {
      const options = root.current?.querySelectorAll("[role=menuitem]:not(:disabled)");
      (pendingFocus.current === "last" ? options?.[options.length - 1] : options?.[0])?.focus();
      pendingFocus.current = null;
    }
    const outside = (event) => {
      if (!root.current?.contains(event.target)) setOpen(false);
    };
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [open]);
  function close() {
    setOpen(false);
    trigger.current?.focus();
  }
  const link = /* @__PURE__ */ React2.createElement("button", { ref: trigger, type: "button", className: "lu-nav-link", "data-type": hasMenu || item.dropdown ? "dropdown" : "link", "data-current": Boolean(current), "data-padding": padding, "aria-current": current && !hasMenu ? "page" : void 0, "aria-haspopup": hasMenu ? "menu" : void 0, "aria-expanded": hasMenu ? open : void 0, "aria-controls": hasMenu && open ? menuId : void 0, onClick: () => hasMenu ? setOpen((value) => !value) : onChange?.(item.value), onKeyDown: (event) => {
    if (hasMenu && (event.key === "ArrowDown" || event.key === "ArrowUp")) {
      event.preventDefault();
      pendingFocus.current = event.key === "ArrowUp" ? "last" : "first";
      if (open) {
        const options = root.current?.querySelectorAll("[role=menuitem]:not(:disabled)");
        (pendingFocus.current === "last" ? options?.[options.length - 1] : options?.[0])?.focus();
        pendingFocus.current = null;
      } else setOpen(true);
    }
  } }, item.icon && /* @__PURE__ */ React2.createElement(Icon, { name: item.icon, size: 20 }), /* @__PURE__ */ React2.createElement("span", null, item.label), item.badge && /* @__PURE__ */ React2.createElement(Badge, { size: "sm", color: "brand" }, item.badge), (hasMenu || item.dropdown) && /* @__PURE__ */ React2.createElement(Icon, { name: "ChevronDown", size: 20 }));
  return hasMenu ? /* @__PURE__ */ React2.createElement("div", { className: "lu-nav-group", ref: root, onKeyDown: (event) => {
    if (event.key === "Escape" && open) {
      event.preventDefault();
      event.stopPropagation();
      close();
    }
  } }, link, open && /* @__PURE__ */ React2.createElement(Menu, { id: menuId, items: item.items, onSelect: (value) => {
    close();
    onChange?.(value);
  } })) : link;
}
function NavigationLinks({ items, active, onChange, padding = true, breakpoint = "desktop", sidebar = false, label }) {
  return /* @__PURE__ */ React2.createElement("nav", { className: cx("lu-navigation", sidebar && "lu-sidebar-navigation"), "data-breakpoint": breakpoint, "aria-label": label || "Navigation" }, items.map((item) => /* @__PURE__ */ React2.createElement(NavigationLink, { key: item.value, ...{ item, active, onChange, padding, breakpoint } })));
}
function useResponsiveBreakpoint(requested, root, sidebar = false) {
  const [width, setWidth] = useState(() => typeof window === "undefined" ? 1280 : window.innerWidth);
  React2.useLayoutEffect(() => {
    if (requested !== "auto") return;
    const measure = () => setWidth(sidebar ? window.innerWidth : root.current?.getBoundingClientRect().width || window.innerWidth);
    measure();
    window.addEventListener("resize", measure);
    const observer = new ResizeObserver(measure);
    if (root.current && !sidebar) observer.observe(root.current);
    return () => {
      window.removeEventListener("resize", measure);
      observer.disconnect();
    };
  }, [requested, root, sidebar]);
  return requested === "auto" ? width < 768 ? "mobile" : !sidebar && width < 1024 ? "tablet" : "desktop" : requested;
}
function Navigation({ items = [], active, onChange, size = "md", breakpoint: requestedBreakpoint = "auto", className, padding = true, brand = /* @__PURE__ */ React2.createElement(Logo, null), actions, menuOpen, defaultOpen = false, onMenuChange, ...props }) {
  const root = React2.useRef(null), breakpoint = useResponsiveBreakpoint(requestedBreakpoint, root), menuId = useId();
  const [localOpen, setLocalOpen] = useState(defaultOpen);
  const open = menuOpen ?? localOpen;
  function setOpen(next) {
    if (menuOpen === void 0) setLocalOpen(next);
    onMenuChange?.(next);
  }
  function close() {
    setOpen(false);
    root.current?.querySelector(".lu-navigation-menu-button")?.focus();
  }
  return /* @__PURE__ */ React2.createElement("div", { className: cx("lu-navigation-frame", className), ref: root, "data-responsive": requestedBreakpoint === "auto", "data-breakpoint": breakpoint, "data-menu-open": open, onKeyDown: (event) => {
    if (event.key === "Escape" && open && breakpoint !== "desktop") {
      event.preventDefault();
      close();
    }
  }, ...props }, /* @__PURE__ */ React2.createElement("div", { className: "lu-navigation-container" }, /* @__PURE__ */ React2.createElement("div", { className: "lu-navigation-brand" }, brand), breakpoint === "desktop" && /* @__PURE__ */ React2.createElement(NavigationLinks, { items, active, onChange, padding, label: "Primary navigation" }), /* @__PURE__ */ React2.createElement("div", { className: "lu-navigation-actions" }, breakpoint === "desktop" && actions, breakpoint !== "desktop" && /* @__PURE__ */ React2.createElement(NavigationMenuButton, { size, "aria-expanded": open, "aria-controls": open ? menuId : void 0, onClick: () => setOpen(!open) }))), breakpoint !== "desktop" && open && /* @__PURE__ */ React2.createElement("div", { className: "lu-navigation-mobile-menu", id: menuId }, /* @__PURE__ */ React2.createElement(NavigationLinks, { items, active, onChange: (value) => {
    onChange?.(value);
    close();
  }, padding, breakpoint, label: "Primary navigation" }), actions && /* @__PURE__ */ React2.createElement("div", { className: "lu-navigation-mobile-actions" }, actions)));
}
function NavigationMenuButton({ size = "md", ...props }) {
  const expanded = props["aria-expanded"] === true;
  return /* @__PURE__ */ React2.createElement("button", { type: "button", "aria-label": props["aria-expanded"] === void 0 ? "Menu" : expanded ? "Close menu" : "Open menu", className: "lu-navigation-menu-button", "data-size": size, ...props }, expanded ? /* @__PURE__ */ React2.createElement(SourceGlyph, { name: "close", size: 24 }) : /* @__PURE__ */ React2.createElement(SourceGlyph, { name: "hamburger", size: 24 }));
}
function SidebarNavigation({ items = [], sections, footerItems = [], active, onChange, breakpoint: requestedBreakpoint = "auto", padding = true, brand = /* @__PURE__ */ React2.createElement(Logo, null), defaultOpen = false, menuOpen, onMenuChange, className, ...props }) {
  const root = React2.useRef(null), breakpoint = useResponsiveBreakpoint(requestedBreakpoint, root, true), menuId = useId();
  const [localOpen, setLocalOpen] = useState(defaultOpen), open = menuOpen ?? localOpen;
  function setOpen(next) {
    if (menuOpen === void 0) setLocalOpen(next);
    onMenuChange?.(next);
  }
  function close() {
    setOpen(false);
    requestAnimationFrame(() => root.current?.querySelector(".lu-navigation-menu-button")?.focus());
  }
  function select(value) {
    onChange?.(value);
    if (breakpoint === "mobile") close();
  }
  const groups = sections || [{ items }];
  const panel = /* @__PURE__ */ React2.createElement("div", { className: "lu-sidebar-panel" }, /* @__PURE__ */ React2.createElement("div", { className: "lu-sidebar-content" }, /* @__PURE__ */ React2.createElement("div", { className: "lu-sidebar-brand" }, brand), /* @__PURE__ */ React2.createElement("div", { className: "lu-sidebar-sections" }, groups.map((group, i) => /* @__PURE__ */ React2.createElement("div", { className: "lu-sidebar-section", key: group.id || i }, group.label && /* @__PURE__ */ React2.createElement(Text, { variant: "body-xs-medium", className: "lu-sidebar-section-title" }, group.label), /* @__PURE__ */ React2.createElement(NavigationLinks, { sidebar: true, items: group.items, active, onChange: select, padding, breakpoint, label: typeof group.label === "string" ? group.label : "Sidebar navigation" }))))), footerItems.length > 0 && /* @__PURE__ */ React2.createElement("div", { className: "lu-sidebar-footer" }, /* @__PURE__ */ React2.createElement(NavigationLinks, { sidebar: true, items: footerItems, active, onChange: select, padding, breakpoint, label: "Support" })));
  return /* @__PURE__ */ React2.createElement("div", { className: cx("lu-sidebar-frame", className), ref: root, "data-breakpoint": breakpoint, "data-menu-open": open, onKeyDown: (event) => {
    if (event.key === "Escape" && open && breakpoint === "mobile") {
      event.preventDefault();
      close();
    }
  }, ...props }, breakpoint === "desktop" ? panel : /* @__PURE__ */ React2.createElement(React2.Fragment, null, /* @__PURE__ */ React2.createElement("div", { className: "lu-sidebar-mobile-header" }, brand, /* @__PURE__ */ React2.createElement(NavigationMenuButton, { "aria-expanded": open, "aria-controls": open ? menuId : void 0, onClick: () => setOpen(!open) })), open && /* @__PURE__ */ React2.createElement("div", { className: "lu-sidebar-mobile-overlay", id: menuId }, /* @__PURE__ */ React2.createElement("button", { className: "lu-sidebar-backdrop", tabIndex: -1, "aria-label": "Dismiss overlay", onClick: close }), panel, /* @__PURE__ */ React2.createElement(CloseButton, { className: "lu-sidebar-mobile-close", color: "on color", label: "Close menu", onClick: close }))));
}
function FileUploader({ onChange, accept, multiple = false, disabled = false, error = false, hint = "Accepts .gif .jpg and .png", ...props }) {
  const [names, setNames] = useState([]), [dragging, setDragging] = useState(false);
  function choose(files) {
    if (disabled) return;
    const incoming = Array.from(files);
    setNames(incoming.map((f) => f.name));
    onChange?.(incoming);
  }
  return /* @__PURE__ */ React2.createElement("label", { className: "lu-upload", "data-disabled": disabled, "data-error": Boolean(error), "data-dragging": dragging, onDragOver: (e) => {
    e.preventDefault();
    if (!disabled) setDragging(true);
  }, onDragLeave: () => setDragging(false), onDrop: (e) => {
    e.preventDefault();
    setDragging(false);
    choose(e.dataTransfer.files);
  }, ...props }, /* @__PURE__ */ React2.createElement("div", { className: "lu-upload-content" }, /* @__PURE__ */ React2.createElement(Icon, { name: "ImageCircle", size: 24 }), /* @__PURE__ */ React2.createElement("div", { className: "lu-upload-copy" }, /* @__PURE__ */ React2.createElement("strong", null, "Drop your file(s) here or ", /* @__PURE__ */ React2.createElement("span", { className: "lu-upload-link" }, "Upload")), /* @__PURE__ */ React2.createElement("span", null, names.length ? names.join(", ") : hint))), /* @__PURE__ */ React2.createElement("input", { type: "file", accept, multiple, disabled, onChange: (e) => choose(e.target.files), "aria-label": "Upload file" }));
}
function FileProgressCard({ name = "Document.pdf", detail, progress = 0, complete = false, failed = false, paused = false, onPause, onRemove, onRetry, onDownload, ...props }) {
  return /* @__PURE__ */ React2.createElement("div", { className: "lu-file-progress-card", "data-complete": complete, "data-failed": failed, ...props }, /* @__PURE__ */ React2.createElement("div", { className: "lu-file-progress-main" }, /* @__PURE__ */ React2.createElement("span", { className: "lu-file-progress-icon" }, /* @__PURE__ */ React2.createElement(Icon, { name: "File", size: 16 })), /* @__PURE__ */ React2.createElement("div", { className: "lu-file-progress-text" }, /* @__PURE__ */ React2.createElement(Text, { variant: "body-sm-medium" }, name), failed ? /* @__PURE__ */ React2.createElement(Text, { variant: "body-xs" }, detail || "Upload failed") : !complete ? /* @__PURE__ */ React2.createElement(ProgressBar, { value: progress }) : null), complete && onDownload && /* @__PURE__ */ React2.createElement(IconButton, { icon: "Download", label: "Download file", size: "sm", variant: "ghost-secondary", onClick: onDownload }), " ", !complete && !failed && onPause && /* @__PURE__ */ React2.createElement(IconButton, { icon: paused ? "Play" : "Pause", label: paused ? "Resume upload" : "Pause upload", size: "sm", variant: "ghost-secondary", onClick: onPause })), onRemove && /* @__PURE__ */ React2.createElement(CloseButton, { label: "Remove file", className: "lu-file-progress-close", onClick: onRemove }), failed && /* @__PURE__ */ React2.createElement("div", { className: "lu-file-progress-action" }, /* @__PURE__ */ React2.createElement(Button, { size: "sm", tone: "critical", variant: "link", onClick: onRetry }, "Try again")));
}
function Table({ columns, rows, striped = false, style, bordered = true, radius, selectable = false, rowActions, selectionColumn, selectedRowKeys, defaultSelectedRowKeys = [], onSelectionChange, getRowKey = (row, index) => row.id ?? index, ...props }) {
  const [localSelection, setLocalSelection] = useState(defaultSelectedRowKeys);
  const selection = selectedRowKeys ?? localSelection;
  const selected = new Set(selection);
  const keys = rows.map(getRowKey);
  const allChecked = keys.length > 0 && keys.every((key) => selected.has(key));
  const someChecked = !allChecked && keys.some((key) => selected.has(key));
  const separate = selectable && selectionColumn == null;
  const fixed = columns.length > 0 && columns.every((c) => typeof c.width === "number");
  const corner = radiusTokens.includes(radius) ? "calc(var(--vesper-radius-" + radius + ") * 1px)" : void 0;
  const firstKey = columns[0]?.key;
  function updateSelection(rowKeys, checked) {
    const next = checked ? [.../* @__PURE__ */ new Set([...selection, ...rowKeys])] : selection.filter((key) => !rowKeys.includes(key));
    if (selectedRowKeys === void 0) setLocalSelection(next);
    onSelectionChange?.(next);
  }
  const selectAll = (label) => /* @__PURE__ */ React2.createElement(Checkbox, { "aria-label": label == null ? "Select visible rows" : void 0, checked: allChecked, indeterminate: someChecked, disabled: !keys.length, onChange: (event) => updateSelection(keys, event.target.checked) }, label);
  function selectRow(index, label) {
    const name = rows[index][firstKey];
    return /* @__PURE__ */ React2.createElement(Checkbox, { "aria-label": label == null ? "Select " + (typeof name === "string" ? name : keys[index]) : void 0, checked: selected.has(keys[index]), onChange: (event) => updateSelection([keys[index]], event.target.checked) }, label);
  }
  return /* @__PURE__ */ React2.createElement("div", { className: "lu-table-wrap", "data-bordered": bordered, style: { "--table-radius": corner } }, /* @__PURE__ */ React2.createElement("table", { className: "lu-table", "data-striped": striped, style: { ...fixed && !separate && !rowActions ? { width: columns.reduce((sum, c) => sum + c.width, 0), tableLayout: "fixed" } : {}, ...style }, ...props }, /* @__PURE__ */ React2.createElement("colgroup", null, separate && /* @__PURE__ */ React2.createElement("col", { className: "lu-table-check" }), columns.map((col) => /* @__PURE__ */ React2.createElement("col", { key: col.key, style: { width: col.width } })), rowActions && /* @__PURE__ */ React2.createElement("col", { className: "lu-table-actions" })), /* @__PURE__ */ React2.createElement("thead", null, /* @__PURE__ */ React2.createElement("tr", null, separate && /* @__PURE__ */ React2.createElement("th", { scope: "col", className: "lu-table-check" }, selectAll(null)), columns.map((col) => /* @__PURE__ */ React2.createElement("th", { scope: "col", key: col.key }, col.key === selectionColumn ? selectAll(col.label) : col.label)), rowActions && /* @__PURE__ */ React2.createElement("th", { scope: "col", className: "lu-table-actions" }, "Actions"))), /* @__PURE__ */ React2.createElement("tbody", null, rows.map((row, index) => {
    const stripe = striped && index % 2 === 1;
    return /* @__PURE__ */ React2.createElement("tr", { key: keys[index], "aria-selected": separate || selectionColumn != null ? selected.has(keys[index]) : void 0 }, separate && /* @__PURE__ */ React2.createElement("td", { className: "lu-table-check", "data-striped": stripe, "data-cell-type": "checkbox" }, selectRow(index, null)), columns.map((col) => {
      const value = row[col.key];
      const content = col.render ? col.render(row) : col.type === "badge" && value != null ? /* @__PURE__ */ React2.createElement(Badge, { size: "sm", color: col.badgeColors?.[value] ?? "gray" }, value) : value;
      const check = col.key === selectionColumn;
      return /* @__PURE__ */ React2.createElement("td", { key: col.key, "data-column-label": typeof col.label === "string" ? col.label : void 0, "data-cell-type": check ? "checkbox" : col.type || "heading", "data-striped": stripe }, check ? selectRow(index, content) : content);
    }), rowActions && /* @__PURE__ */ React2.createElement("td", { "data-cell-type": "text", "data-striped": stripe, className: "lu-table-actions" }, /* @__PURE__ */ React2.createElement("div", { className: "lu-layout-actions" }, rowActions(row, index))));
  }))));
}
function Modal({ open, onClose, title, children, footer, tone, icon, variant = "simple", breakpoint = "desktop", inline = false, className, ...props }) {
  const ref = React2.useRef(null);
  const titleId = useId();
  useEffect2(() => {
    if (inline) return;
    if (open && !ref.current?.open) ref.current?.showModal();
    if (!open && ref.current?.open) ref.current?.close();
  }, [open, inline]);
  return /* @__PURE__ */ React2.createElement("dialog", { className: cx("lu-modal", className), "data-inline": inline, open: inline ? Boolean(open) : void 0, ref, "aria-labelledby": title ? titleId : void 0, "data-variant": variant, "data-breakpoint": breakpoint, onCancel: (e) => {
    e.preventDefault();
    onClose?.();
  }, onClick: (e) => {
    if (e.target === ref.current) onClose?.();
  }, ...props }, /* @__PURE__ */ React2.createElement("div", { className: "lu-modal-content" }, (tone || icon) && /* @__PURE__ */ React2.createElement("div", { className: "lu-modal-icon", "data-tone": tone || "info" }, /* @__PURE__ */ React2.createElement(Icon, { name: icon || toneIcon[tone] || "CircleInformation", size: 20 })), /* @__PURE__ */ React2.createElement("div", { className: "lu-modal-text" }, title && /* @__PURE__ */ React2.createElement("strong", { id: titleId }, title), /* @__PURE__ */ React2.createElement("div", null, children)), onClose && /* @__PURE__ */ React2.createElement(CloseButton, { className: "lu-modal-close", label: "Close", onClick: onClose })), footer && /* @__PURE__ */ React2.createElement("footer", null, /* @__PURE__ */ React2.createElement(ModalActionTone.Provider, { value: tone || "default" }, footer)));
}
function Banner({ title, children, tone = "brand", color: explicitColor, icon, action, onClose, fullWidth = false, breakpoint = "desktop", ...props }) {
  const color = normalizeColor(explicitColor, tone);
  const isLink = React2.isValidElement(action) && action.type === Button && ["link", "link-color"].includes(action.props.variant);
  const linkProps = color === "gray" ? { variant: "link", tone: "default" } : { variant: "link-color", tone: color === "brand" ? "default" : color };
  const bannerAction = isLink ? React2.cloneElement(action, linkProps) : action;
  return /* @__PURE__ */ React2.createElement("div", { className: "lu-banner-frame", "data-breakpoint": breakpoint, "data-full-width": fullWidth, ...props }, /* @__PURE__ */ React2.createElement("div", { className: "lu-banner", "data-tone": color, "data-full-width": fullWidth, "data-breakpoint": breakpoint, "data-dismissable": Boolean(onClose) }, /* @__PURE__ */ React2.createElement("div", { className: "lu-banner-content" }, icon && /* @__PURE__ */ React2.createElement(Icon, { name: icon, size: 20 }), /* @__PURE__ */ React2.createElement("div", null, title && /* @__PURE__ */ React2.createElement("strong", null, title), children), bannerAction), onClose && /* @__PURE__ */ React2.createElement(CloseButton, { className: "lu-banner-close", color, onClick: onClose })));
}
function Rating({ value, defaultValue = 0, onChange, max = 5, disabled = false, ...props }) {
  const [local, setLocal] = useState(defaultValue);
  const score = value ?? local;
  const current = Math.max(1, Math.min(max, Math.round(score)));
  const choose = (next) => {
    if (value === void 0) setLocal(next);
    onChange?.(next);
  };
  function move2(e, index) {
    const next = {
      ArrowLeft: index === 1 ? max : index - 1,
      ArrowUp: index === 1 ? max : index - 1,
      ArrowRight: index === max ? 1 : index + 1,
      ArrowDown: index === max ? 1 : index + 1,
      Home: 1,
      End: max
    }[e.key];
    if (!next) return;
    e.preventDefault();
    e.currentTarget.parentElement.children[next - 1].focus();
    choose(next);
  }
  return /* @__PURE__ */ React2.createElement("div", { className: "lu-rating", role: "radiogroup", "aria-label": "Rating", ...props }, Array.from({ length: max }, (_, i) => {
    const fill = Math.min(1, Math.max(0, score - i));
    return /* @__PURE__ */ React2.createElement(
      "button",
      {
        key: i,
        type: "button",
        role: "radio",
        disabled,
        tabIndex: current === i + 1 ? 0 : -1,
        "aria-checked": score > 0 && current === i + 1,
        "aria-label": i === 0 ? "1 star" : i + 1 + " stars",
        onKeyDown: (e) => move2(e, i + 1),
        onClick: () => choose(i + 1)
      },
      /* @__PURE__ */ React2.createElement(SourceGlyph, { name: "star", size: 24, className: "lu-rating-star" }),
      /* @__PURE__ */ React2.createElement("span", { className: "lu-rating-fill", style: { clipPath: "inset(0 " + (100 - fill * 100) + "% 0 0)" } }, /* @__PURE__ */ React2.createElement(SourceGlyph, { name: "star", size: 24, className: "lu-rating-star" }))
    );
  }));
}
function InlineText({ children, tone = "default", icon, error = false, disabled = false, className, ...props }) {
  return /* @__PURE__ */ React2.createElement("span", { className: cx("lu-inline-text", className), "data-tone": error ? "critical" : tone, "data-disabled": disabled, ...props }, icon && /* @__PURE__ */ React2.createElement(Icon, { name: icon, size: 16 }), /* @__PURE__ */ React2.createElement("span", { className: "lu-inline-text-label" }, children));
}
function InlineLabel({ className, ...props }) {
  return /* @__PURE__ */ React2.createElement(InlineText, { ...props, className: cx("lu-inline-label", className) });
}
function Toast({ variant = "simple", breakpoint = "desktop", inline = false, action, title, children, tone = "info", icon, onClose, className, ...props }) {
  const simple = variant === "simple";
  return /* @__PURE__ */ React2.createElement("div", { className: cx("lu-toast", className), "data-variant": variant, "data-breakpoint": breakpoint, "data-inline": inline, "data-tone": tone, role: "status", ...props }, simple ? /* @__PURE__ */ React2.createElement(React2.Fragment, null, /* @__PURE__ */ React2.createElement("span", { className: "lu-toast-text" }, title ?? children), (action || onClose) && /* @__PURE__ */ React2.createElement("div", { className: "lu-toast-actions" }, action, onClose && /* @__PURE__ */ React2.createElement("span", { className: "lu-toast-dismiss-slot" }, /* @__PURE__ */ React2.createElement(CloseButton, { className: "lu-toast-close", onClick: onClose })))) : /* @__PURE__ */ React2.createElement(React2.Fragment, null, /* @__PURE__ */ React2.createElement("span", { className: "lu-toast-icon" }, /* @__PURE__ */ React2.createElement(Icon, { name: icon || "Bell", size: 20 })), /* @__PURE__ */ React2.createElement("div", { className: "lu-toast-main" }, /* @__PURE__ */ React2.createElement("div", { className: "lu-toast-text" }, title && /* @__PURE__ */ React2.createElement("strong", { className: "lu-toast-title" }, title), children && /* @__PURE__ */ React2.createElement("span", { className: "lu-toast-description" }, children)), action && /* @__PURE__ */ React2.createElement("div", { className: "lu-toast-actions" }, action))));
}

// src/application-components.jsx
import React3, { useId as useId2, useMemo, useState as useState2, useRef, useLayoutEffect } from "react";
var cx2 = (...parts) => parts.filter(Boolean).join(" ");
var numberFormat = /* @__PURE__ */ new Intl.NumberFormat("en-US", { maximumFractionDigits: 1 });
var clamp = (value, min, max) => Math.max(min, Math.min(max, value));
var safeNumber = (value) => typeof value === "number" && Number.isFinite(value) ? value : 0;
function ApplicationCard({ header, footer, children, compact = false, flush = false, className, ...props }) {
  return /* @__PURE__ */ React3.createElement("section", { className: cx2("va-card", className), "data-compact": compact, ...props }, header && /* @__PURE__ */ React3.createElement("div", { className: "va-card-header-slot" }, header), /* @__PURE__ */ React3.createElement("div", { className: "va-card-body", "data-flush": flush }, children), footer && /* @__PURE__ */ React3.createElement("div", { className: "va-card-footer-slot" }, footer));
}
function ApplicationHeader({ title, description, actions, leading, badge, children, variant = "section", divider = false, className, ...props }) {
  const size = variant === "page" ? "2xl" : "lg";
  return /* @__PURE__ */ React3.createElement("header", { className: cx2("va-header", className), "data-variant": variant, "data-divider": divider, ...props }, /* @__PURE__ */ React3.createElement("div", { className: "va-header-main" }, /* @__PURE__ */ React3.createElement("div", { className: "va-header-leading" }, leading && /* @__PURE__ */ React3.createElement("div", { className: "va-header-icon" }, leading), /* @__PURE__ */ React3.createElement("div", { className: "va-header-text" }, /* @__PURE__ */ React3.createElement("div", { className: "va-title-row" }, typeof title === "string" || typeof title === "number" ? /* @__PURE__ */ React3.createElement(Heading, { as: variant === "page" ? "h1" : "h2", size }, title) : /* @__PURE__ */ React3.createElement("div", { className: "va-title-control" }, title), badge), description && /* @__PURE__ */ React3.createElement(Body, { size: "sm" }, description))), actions && /* @__PURE__ */ React3.createElement("div", { className: "va-actions" }, actions)), children && /* @__PURE__ */ React3.createElement("div", { className: "va-header-content" }, children));
}
function ApplicationFooter({ summary, children, actions, className, ...props }) {
  return /* @__PURE__ */ React3.createElement("footer", { className: cx2("va-footer", className), ...props }, summary && /* @__PURE__ */ React3.createElement("div", { className: "va-footer-summary" }, summary), children, actions && /* @__PURE__ */ React3.createElement("div", { className: "va-actions" }, actions));
}
function ActionPanel({ title, description, children, actions, layout = "stacked", tone = "default", className, ...props }) {
  return /* @__PURE__ */ React3.createElement("section", { className: cx2("va-action-panel", className), "data-layout": layout, "data-tone": tone, ...props }, /* @__PURE__ */ React3.createElement("div", { className: "va-action-content" }, /* @__PURE__ */ React3.createElement("div", { className: "va-action-heading" }, /* @__PURE__ */ React3.createElement(Heading, { as: "h3", size: "xl" }, title), description && /* @__PURE__ */ React3.createElement(Body, { size: "sm" }, description)), children), actions && /* @__PURE__ */ React3.createElement("div", { className: "va-actions" }, actions));
}
function StackedList({ items = [], density = "default", divided = true, className, ...props }) {
  return /* @__PURE__ */ React3.createElement("ul", { className: cx2("va-stacked-list", className), "data-density": density, "data-divided": divided, ...props }, items.map((item, index) => /* @__PURE__ */ React3.createElement("li", { key: item.id ?? index, className: "va-stacked-row" }, /* @__PURE__ */ React3.createElement("div", { className: "va-stacked-leading" }, item.avatar ? /* @__PURE__ */ React3.createElement(Avatar, { size: "sm", ...item.avatar }) : item.icon ? /* @__PURE__ */ React3.createElement(Icon, { name: item.icon, size: 20 }) : item.leading, /* @__PURE__ */ React3.createElement("div", { className: "va-stacked-copy" }, /* @__PURE__ */ React3.createElement(Text, { variant: "body-sm-medium" }, item.title), item.description && /* @__PURE__ */ React3.createElement(Body, { size: "sm" }, item.description))), (item.metadata || item.action) && /* @__PURE__ */ React3.createElement("div", { className: "va-stacked-trailing" }, item.metadata && /* @__PURE__ */ React3.createElement("div", { className: "va-stacked-meta" }, item.metadata), item.action))));
}
function RadioCardGroup({ name, label, options = [], value, defaultValue, onChange, layout = "list", density = "standard", disabled = false, className, ...props }) {
  const autoId = useId2(), groupName = name || autoId;
  const [local, setLocal] = useState2(defaultValue ?? options.find((option) => !option.disabled)?.value);
  const selected = value ?? local;
  const choose = (next) => {
    if (value === void 0) setLocal(next);
    onChange?.(next);
  };
  return /* @__PURE__ */ React3.createElement("fieldset", { className: cx2("va-radio-group", className), "data-layout": layout, "data-density": density, disabled, ...props }, label && /* @__PURE__ */ React3.createElement("legend", null, /* @__PURE__ */ React3.createElement(Text, { variant: "body-md-medium" }, label)), /* @__PURE__ */ React3.createElement("div", { className: "va-radio-options" }, options.map((option) => {
    const active = selected === option.value;
    return /* @__PURE__ */ React3.createElement("div", { key: option.value, className: "va-radio-option", "data-selected": active, "data-disabled": disabled || Boolean(option.disabled) }, /* @__PURE__ */ React3.createElement(Radio, { name: groupName, value: option.value, checked: active, disabled: disabled || option.disabled, onChange: () => choose(option.value) }, /* @__PURE__ */ React3.createElement("span", { className: "va-radio-option-content" }, option.icon && /* @__PURE__ */ React3.createElement("span", { className: "va-choice-icon" }, /* @__PURE__ */ React3.createElement(Icon, { name: option.icon, size: 20 })), /* @__PURE__ */ React3.createElement("span", { className: "va-choice-text" }, /* @__PURE__ */ React3.createElement(Text, { variant: "body-sm-medium" }, option.label), option.description && /* @__PURE__ */ React3.createElement(Body, { as: "span", size: "sm" }, option.description), option.detail && /* @__PURE__ */ React3.createElement(Body, { as: "span", size: "xs" }, option.detail)), option.trailing && /* @__PURE__ */ React3.createElement("span", { className: "va-choice-trailing" }, option.trailing))));
  })));
}
function ApplicationNotification({ title, description, icon, avatar, tone = "info", actions, variant = "inline", onDismiss, className, ...props }) {
  const toneIcon2 = { info: "CircleInformation", success: "CircleCheck", warning: "TriangleExclamation", critical: "CircleExclamation", default: "Bell" };
  return /* @__PURE__ */ React3.createElement("article", { className: cx2("va-notification", className), "data-variant": variant, "data-tone": tone, role: "status", ...props }, /* @__PURE__ */ React3.createElement("div", { className: "va-notification-main" }, avatar ? /* @__PURE__ */ React3.createElement(Avatar, { size: "md", ...avatar }) : variant !== "split" || icon ? /* @__PURE__ */ React3.createElement("span", { className: "va-notification-icon" }, /* @__PURE__ */ React3.createElement(Icon, { name: icon || toneIcon2[tone] || "Bell", size: 20 })) : null, /* @__PURE__ */ React3.createElement("div", { className: "va-notification-content" }, /* @__PURE__ */ React3.createElement(Text, { variant: "body-sm-medium" }, title), description && /* @__PURE__ */ React3.createElement(Body, { size: "sm" }, description), variant === "below" && actions && /* @__PURE__ */ React3.createElement("div", { className: "va-actions" }, actions)), onDismiss && /* @__PURE__ */ React3.createElement(CloseButton, { label: "Dismiss notification", onClick: onDismiss })), variant !== "below" && actions && /* @__PURE__ */ React3.createElement("div", { className: "va-notification-actions" }, actions));
}
function seriesValues(values = []) {
  return values.map((item) => safeNumber(typeof item === "number" ? item : item.value));
}
function linePoints(values, width, height, max) {
  return values.map((value, index) => ({ x: values.length < 2 ? width / 2 : index / (values.length - 1) * width, y: height - clamp(value / max, 0, 1) * height }));
}
function Sparkline({ values = [], tone = "brand", label = "Trend", className, ...props }) {
  const data = seriesValues(values);
  const max = Math.max(1, ...data);
  const points = linePoints(data, 112, 64, max);
  const path = points.map((p) => `${p.x},${p.y}`).join(" ");
  return /* @__PURE__ */ React3.createElement("svg", { className: cx2("va-sparkline", className), "data-tone": tone, viewBox: "0 0 112 64", role: "img", "aria-label": label, preserveAspectRatio: "none", ...props }, points.length > 0 && /* @__PURE__ */ React3.createElement(React3.Fragment, null, /* @__PURE__ */ React3.createElement("polygon", { points: `0,64 ${path} 112,64`, className: "va-chart-area" }), /* @__PURE__ */ React3.createElement("polyline", { points: path, className: "va-chart-line", vectorEffect: "non-scaling-stroke" })));
}
function MetricCard({ label, value, icon, badge, change, trend = "positive", helper, series, progress, actions, variant = "standard", compact = false, className, ...props }) {
  const changeContent = change != null ? /* @__PURE__ */ React3.createElement("div", { className: "va-metric-trend" }, /* @__PURE__ */ React3.createElement(Badge, { color: trend === "negative" ? "critical" : trend === "neutral" ? "gray" : "success", borderless: true, icon: trend === "negative" ? "ArrowDown" : trend === "neutral" ? void 0 : "ArrowUp" }, change), helper && /* @__PURE__ */ React3.createElement(Body, { size: "xs" }, helper)) : helper ? /* @__PURE__ */ React3.createElement(Body, { size: "xs" }, helper) : null;
  const inlineChange = ["badge", "icon", "progress"].includes(variant);
  const first = variant === "value-first";
  const labelRow = /* @__PURE__ */ React3.createElement("div", { className: "va-metric-label" }, /* @__PURE__ */ React3.createElement("div", { className: "va-metric-label-text" }, variant === "standard" && icon && /* @__PURE__ */ React3.createElement(Icon, { name: icon, size: 20 }), /* @__PURE__ */ React3.createElement(Text, { variant: "body-sm-medium" }, label)), badge, !first && actions);
  const amount = /* @__PURE__ */ React3.createElement("div", { className: "va-metric-value" }, /* @__PURE__ */ React3.createElement(Heading, { as: "h3", size: variant === "icon" ? "2xl" : "3xl" }, value), inlineChange && changeContent);
  const plot = series?.length > 0 && /* @__PURE__ */ React3.createElement(Sparkline, { values: series, tone: trend === "negative" ? "critical" : "brand", label: String(label) + " trend" });
  return /* @__PURE__ */ React3.createElement("section", { className: cx2("va-metric-card", className), "data-variant": variant, "data-compact": compact, ...props }, variant === "icon" && icon && /* @__PURE__ */ React3.createElement("div", { className: "va-metric-icon" }, /* @__PURE__ */ React3.createElement(Icon, { name: icon, size: 32 })), /* @__PURE__ */ React3.createElement("div", { className: "va-metric-content" }, first && /* @__PURE__ */ React3.createElement("div", { className: "va-metric-top" }, icon && /* @__PURE__ */ React3.createElement(Icon, { name: icon, size: 24 }), changeContent, actions), variant === "standard" && labelRow, /* @__PURE__ */ React3.createElement("div", { className: "va-metric-body" }, /* @__PURE__ */ React3.createElement("div", { className: "va-metric-main" }, first ? /* @__PURE__ */ React3.createElement(React3.Fragment, null, amount, labelRow) : variant === "standard" ? /* @__PURE__ */ React3.createElement(React3.Fragment, null, amount, changeContent) : /* @__PURE__ */ React3.createElement(React3.Fragment, null, labelRow, amount)), plot), progress !== void 0 && /* @__PURE__ */ React3.createElement("div", { className: "va-metric-progress" }, /* @__PURE__ */ React3.createElement(ProgressBar, { value: progress, label: String(label) }), /* @__PURE__ */ React3.createElement(Body, { size: "xs" }, progress, "% of target"))));
}
var chartColors = ["brand", "info", "success", "warning", "critical", "gray"];
function dataRows(data) {
  return data.map((item, index) => typeof item === "number" ? { label: String(index + 1), value: safeNumber(item) } : { label: item.label ?? String(index + 1), value: safeNumber(item.value), series: item.series?.map(safeNumber) });
}
function AxisChart({ data, type, max, formatValue, label }) {
  const seriesCount = Math.max(1, ...data.map((item) => item.series?.length || 1));
  const upper = Math.max(1, max == null ? Math.max(...data.flatMap((item) => item.series || [item.value])) : safeNumber(max));
  const points = linePoints(data.map((item) => item.value), 640, 288, upper);
  const ticks = [1, 0.75, 0.5, 0.25, 0];
  return /* @__PURE__ */ React3.createElement("div", { className: "va-axis-chart", role: "img", "aria-label": `${label}. ${data.map((item) => item.label + ": " + formatValue(item.value)).join(", ")}` }, /* @__PURE__ */ React3.createElement("div", { className: "va-chart-y", "aria-hidden": "true" }, ticks.map((tick) => /* @__PURE__ */ React3.createElement("span", { key: tick }, formatValue(upper * tick)))), /* @__PURE__ */ React3.createElement("div", { className: "va-chart-main" }, /* @__PURE__ */ React3.createElement("div", { className: "va-plot", "data-type": type, "aria-hidden": "true" }, /* @__PURE__ */ React3.createElement("div", { className: "va-chart-grid" }, ticks.map((tick) => /* @__PURE__ */ React3.createElement("i", { key: tick }))), type === "bar" ? /* @__PURE__ */ React3.createElement("div", { className: "va-bar-series" }, data.map((item, i) => /* @__PURE__ */ React3.createElement("div", { className: "va-bar-group", key: i }, (item.series || [item.value]).map((value, j) => /* @__PURE__ */ React3.createElement("div", { className: "va-bar", key: j, "data-series": chartColors[j % chartColors.length], title: `${item.label}: ${formatValue(value)}`, style: { height: `${clamp(value / upper, 0, 1) * 100}%` } }))))) : /* @__PURE__ */ React3.createElement("svg", { className: "va-line-plot", viewBox: "0 0 640 288", preserveAspectRatio: "none" }, Array.from({ length: seriesCount }, (_, j) => {
    const series = data.map((item) => item.series?.[j] ?? (j === 0 ? item.value : 0));
    const pts = linePoints(series, 640, 288, upper);
    const line = pts.map((p) => `${p.x},${p.y}`).join(" ");
    return /* @__PURE__ */ React3.createElement("g", { key: j, "data-series": chartColors[j % chartColors.length] }, j === 0 && pts.length > 0 && /* @__PURE__ */ React3.createElement("polygon", { className: "va-chart-area", points: `${pts[0].x},288 ${line} ${pts.at(-1).x},288` }), /* @__PURE__ */ React3.createElement("polyline", { className: "va-chart-line", points: line, vectorEffect: "non-scaling-stroke" }), pts.map((pt, i) => /* @__PURE__ */ React3.createElement("circle", { key: i, cx: pt.x, cy: pt.y, r: "3", className: "va-chart-dot" }, /* @__PURE__ */ React3.createElement("title", null, data[i].label, ": ", formatValue(series[i])))));
  }))), /* @__PURE__ */ React3.createElement("div", { className: "va-chart-x", style: { "--plot-count": data.length }, "aria-hidden": "true" }, data.map((item, i) => /* @__PURE__ */ React3.createElement("span", { key: i }, item.label)))));
}
function DonutChart({ data, formatValue, label, size = "md" }) {
  const total = data.reduce((sum, item) => sum + Math.max(0, item.value), 0);
  let start = 0;
  const stops = data.map((item, i) => {
    const end = start + (total ? Math.max(0, item.value) / total * 100 : 0);
    const stop = `var(--va-chart-${chartColors[i % chartColors.length]}) ${start}% ${end}%`;
    start = end;
    return stop;
  });
  return /* @__PURE__ */ React3.createElement("div", { className: "va-donut-chart", "data-size": size, role: "img", "aria-label": `${label}. ${data.map((item) => item.label + ": " + formatValue(item.value)).join(", ")}` }, /* @__PURE__ */ React3.createElement("div", { className: "va-donut", style: { background: total ? `conic-gradient(${stops.join(",")})` : void 0 } }, /* @__PURE__ */ React3.createElement("div", { className: "va-donut-center" }, /* @__PURE__ */ React3.createElement(Heading, { as: "h3", size: "3xl" }, formatValue(total)), /* @__PURE__ */ React3.createElement(Body, { size: "xs" }, "Total"))), /* @__PURE__ */ React3.createElement("div", { className: "va-chart-legend" }, data.map((item, i) => /* @__PURE__ */ React3.createElement("div", { key: i }, /* @__PURE__ */ React3.createElement("i", { "data-series": chartColors[i % chartColors.length] }), /* @__PURE__ */ React3.createElement(Body, { size: "sm" }, item.label), /* @__PURE__ */ React3.createElement(Text, { variant: "body-sm-medium" }, formatValue(item.value))))));
}
function RadarChart({ data, max, formatValue, label }) {
  const upper = Math.max(1, max == null ? Math.max(...data.map((item) => item.value)) : safeNumber(max));
  const center = 150, radius = 100;
  const position = (index, scale = 1) => {
    const angle = -Math.PI / 2 + index * 2 * Math.PI / Math.max(1, data.length);
    return [center + Math.cos(angle) * radius * scale, center + Math.sin(angle) * radius * scale];
  };
  const polygon = (scale) => data.map((_, i) => position(i, scale).join(",")).join(" ");
  return /* @__PURE__ */ React3.createElement("svg", { className: "va-radar-chart", viewBox: "0 0 300 300", role: "img", "aria-label": `${label}. ${data.map((item) => item.label + ": " + formatValue(item.value)).join(", ")}` }, [0.25, 0.5, 0.75, 1].map((scale) => /* @__PURE__ */ React3.createElement("polygon", { key: scale, points: polygon(scale), className: "va-radar-grid" })), data.map((item, i) => {
    const [x, y] = position(i);
    return /* @__PURE__ */ React3.createElement("line", { key: i, x1: center, y1: center, x2: x, y2: y, className: "va-radar-grid" });
  }), /* @__PURE__ */ React3.createElement("polygon", { points: data.map((item, i) => position(i, clamp(item.value / upper, 0, 1)).join(",")).join(" "), className: "va-radar-area" }), data.map((item, i) => {
    const [x, y] = position(i, 1.2);
    return /* @__PURE__ */ React3.createElement("text", { key: i, x, y, textAnchor: "middle", dominantBaseline: "middle" }, item.label);
  }));
}
function ApplicationChart({ data = [], type = "line", label = "Chart", max, size = "md", formatValue = numberFormat.format, className, ...props }) {
  const rows = dataRows(data);
  return /* @__PURE__ */ React3.createElement("div", { className: cx2("va-chart", className), "data-type": type, ...props }, rows.length === 0 ? /* @__PURE__ */ React3.createElement(Body, { size: "sm" }, "No chart data") : type === "donut" ? /* @__PURE__ */ React3.createElement(DonutChart, { data: rows, label, formatValue, size }) : type === "radar" ? /* @__PURE__ */ React3.createElement(RadarChart, { data: rows, max, label, formatValue }) : /* @__PURE__ */ React3.createElement(AxisChart, { data: rows, max, type, label, formatValue }));
}
function ChartCard({ title, description, actions, data, type = "line", max, size, formatValue, className, ...props }) {
  return /* @__PURE__ */ React3.createElement(ApplicationCard, { className: cx2("va-chart-card", className), header: /* @__PURE__ */ React3.createElement(ApplicationHeader, { variant: "card", title, description, actions }), ...props }, /* @__PURE__ */ React3.createElement(ApplicationChart, { data, type, max, size, formatValue, label: typeof title === "string" ? title : "Chart" }));
}
function ApplicationTable({ title, description, columns, rows = [], getRowKey = (row) => row.id, searchable = true, searchKeys, selectable = false, pageSize = 5, striped = false, actions, filters, className, ...props }) {
  const [query, setQuery] = useState2(""), [page, setPage] = useState2(1), [selected, setSelected] = useState2([]);
  const pageLength = Math.max(1, Math.floor(pageSize) || 1);
  const filtered = useMemo(() => {
    const keyword = query.trim().toLowerCase();
    if (!keyword) return rows;
    return rows.filter((row) => (searchKeys || columns.map((col) => col.key)).some((key) => String(row[key] ?? "").toLowerCase().includes(keyword)));
  }, [rows, query, columns, searchKeys]);
  const count = Math.max(1, Math.ceil(filtered.length / pageLength));
  const activePage = clamp(page, 1, count);
  const offset = (activePage - 1) * pageLength;
  const visible = filtered.slice(offset, offset + pageLength);
  const tableColumns = selectable ? [{ key: "select", label: null, type: "checkbox", width: 56 }, ...columns] : columns;
  return /* @__PURE__ */ React3.createElement(ApplicationCard, { className: cx2("va-data-table", className), flush: true, header: /* @__PURE__ */ React3.createElement(ApplicationHeader, { variant: "card", title, description, actions }, (searchable || filters || selected.length > 0) && /* @__PURE__ */ React3.createElement("div", { className: "va-table-toolbar" }, searchable && /* @__PURE__ */ React3.createElement(TextInput, { icon: "Search", placeholder: "Search records", "aria-label": "Search records", value: query, onChange: (event) => {
    setQuery(event.target.value);
    setPage(1);
  } }), filters, /* @__PURE__ */ React3.createElement("div", { className: "va-table-selected" }, selected.length > 0 && /* @__PURE__ */ React3.createElement(Text, { variant: "body-sm-medium" }, selected.length, " selected")))), footer: /* @__PURE__ */ React3.createElement(ApplicationFooter, { summary: /* @__PURE__ */ React3.createElement(Body, { size: "sm" }, filtered.length ? `${offset + 1}\u2013${Math.min(offset + pageLength, filtered.length)} of ${filtered.length} records` : "0 records"), actions: /* @__PURE__ */ React3.createElement(Pagination, { page: activePage, count, onlyIcon: true, onChange: setPage }) }), ...props }, visible.length ? /* @__PURE__ */ React3.createElement(Table, { bordered: false, radius: "none", columns: tableColumns, rows: visible, striped, selectionColumn: selectable ? "select" : void 0, selectedRowKeys: selected, onSelectionChange: setSelected, getRowKey }) : /* @__PURE__ */ React3.createElement("div", { className: "va-table-empty" }, /* @__PURE__ */ React3.createElement(Icon, { name: "Search", size: 24 }), /* @__PURE__ */ React3.createElement(Heading, { as: "h3", size: "lg" }, "No results"), /* @__PURE__ */ React3.createElement(Body, { size: "sm" }, "Try a different search.")));
}
function ApplicationSidebar({ sections = [], footerItems = [], active, onChange, workspace, profile, secondaryItems = [], secondaryLabel, secondaryActive, onSecondaryChange, collapsed: controlledCollapsed, defaultCollapsed = false, onCollapseChange, className, ...props }) {
  const [localCollapsed, setLocalCollapsed] = useState2(defaultCollapsed), [mobileOpen, setMobileOpen] = useState2(false);
  const collapsed = controlledCollapsed ?? localCollapsed;
  const split = secondaryItems.length > 0;
  const toggleCollapsed = () => {
    if (controlledCollapsed === void 0) setLocalCollapsed(!collapsed);
    onCollapseChange?.(!collapsed);
  };
  const navItems = (items = []) => items.map((item) => /* @__PURE__ */ React3.createElement("button", { type: "button", key: item.value, className: "va-sidebar-link", "data-active": item.value === active, "aria-current": item.value === active ? "page" : void 0, "aria-label": item.label, title: collapsed ? item.label : void 0, onClick: () => {
    onChange?.(item.value);
    item.onClick?.();
    setMobileOpen(false);
  } }, item.icon && /* @__PURE__ */ React3.createElement(Icon, { name: item.icon, size: 20 }), /* @__PURE__ */ React3.createElement("span", null, item.label), item.badge && /* @__PURE__ */ React3.createElement(Badge, { size: "sm", borderless: true }, item.badge)));
  return /* @__PURE__ */ React3.createElement("aside", { className: cx2("va-sidebar", className), "data-collapsed": collapsed, "data-split": split, "data-mobile-open": mobileOpen, ...props }, /* @__PURE__ */ React3.createElement("div", { className: "va-sidebar-mobile" }, /* @__PURE__ */ React3.createElement(Logo, { size: "xs", color: "brand" }), /* @__PURE__ */ React3.createElement(IconButton, { size: "sm", icon: mobileOpen ? "XAlphabet" : "Sidebar", label: mobileOpen ? "Close navigation" : "Open navigation", variant: "ghost-secondary", "aria-expanded": mobileOpen, onClick: () => setMobileOpen(!mobileOpen) })), /* @__PURE__ */ React3.createElement("div", { className: "va-sidebar-panel" }, /* @__PURE__ */ React3.createElement("div", { className: "va-sidebar-primary" }, /* @__PURE__ */ React3.createElement("div", { className: "va-sidebar-top" }, /* @__PURE__ */ React3.createElement("div", { className: "va-sidebar-brand" }, /* @__PURE__ */ React3.createElement(Logo, { size: "xs", onlyIcon: collapsed || split, color: "brand" }), /* @__PURE__ */ React3.createElement(IconButton, { size: "sm", icon: "Sidebar", label: collapsed ? "Expand sidebar" : "Collapse sidebar", variant: "ghost-secondary", "aria-expanded": !collapsed, onClick: toggleCollapsed })), workspace && /* @__PURE__ */ React3.createElement("div", { className: "va-sidebar-workspace" }, workspace), /* @__PURE__ */ React3.createElement("nav", { className: "va-sidebar-groups", "aria-label": "Workspace" }, sections.map((section, i) => /* @__PURE__ */ React3.createElement("div", { className: "va-sidebar-group", key: section.id ?? i }, section.label && /* @__PURE__ */ React3.createElement(Text, { variant: "body-xs-medium", className: "va-sidebar-group-label" }, section.label), /* @__PURE__ */ React3.createElement("div", { className: "va-sidebar-links" }, navItems(section.items)))))), /* @__PURE__ */ React3.createElement("div", { className: "va-sidebar-bottom" }, footerItems.length > 0 && /* @__PURE__ */ React3.createElement("div", { className: "va-sidebar-links" }, navItems(footerItems)), profile && /* @__PURE__ */ React3.createElement("div", { className: "va-sidebar-profile" }, profile))), split && !collapsed && /* @__PURE__ */ React3.createElement("nav", { className: "va-sidebar-secondary", "aria-label": "Section navigation" }, secondaryLabel && /* @__PURE__ */ React3.createElement(Text, { variant: "body-md-medium" }, secondaryLabel), /* @__PURE__ */ React3.createElement("div", { className: "va-sidebar-links" }, secondaryItems.map((item) => /* @__PURE__ */ React3.createElement("button", { key: item.value, type: "button", className: "va-sidebar-link", "data-active": item.value === secondaryActive, "aria-current": item.value === secondaryActive ? "page" : void 0, onClick: () => {
    onSecondaryChange?.(item.value);
    item.onClick?.();
    setMobileOpen(false);
  } }, item.icon && /* @__PURE__ */ React3.createElement(Icon, { name: item.icon, size: 20 }), /* @__PURE__ */ React3.createElement("span", null, item.label), item.badge && /* @__PURE__ */ React3.createElement(Badge, { size: "sm", borderless: true }, item.badge)))))));
}
function ApplicationShell({ sidebar, header, children, className, ...props }) {
  const content = React3.Children.toArray(children);
  const pageHeader = header || (React3.isValidElement(content[0]) && content[0].type === ApplicationHeader ? content.shift() : null);
  const leadContent = pageHeader ? content.shift() : null;
  return /* @__PURE__ */ React3.createElement("div", { className: "va-shell-container" }, /* @__PURE__ */ React3.createElement("div", { className: cx2("va-shell", className), ...props }, sidebar, /* @__PURE__ */ React3.createElement("main", { className: "va-shell-main" }, pageHeader && /* @__PURE__ */ React3.createElement("div", { className: "va-shell-lead" }, pageHeader, leadContent), content)));
}
function ApplicationDialog({ title, description, icon, tone, children, actions, open, onClose, inline = false, className, ...props }) {
  return /* @__PURE__ */ React3.createElement(Modal, { inline, open, onClose, title, variant: "left-align", tone, icon, className, ...props, "data-application-dialog": "true" }, /* @__PURE__ */ React3.createElement("div", { className: "va-dialog-content" }, (description || children) && /* @__PURE__ */ React3.createElement("div", { className: "va-dialog-details" }, description && /* @__PURE__ */ React3.createElement(Body, { size: "sm" }, description), children), actions && /* @__PURE__ */ React3.createElement("div", { className: "va-actions va-dialog-actions" }, actions)));
}
function AuthenticationCard({ title, description, children, actions, footer, brand = /* @__PURE__ */ React3.createElement(Logo, { size: "sm" }), layout = "page", className, ...props }) {
  return /* @__PURE__ */ React3.createElement("section", { className: cx2("va-auth-card", className), "data-layout": layout, ...props }, /* @__PURE__ */ React3.createElement("div", { className: "va-auth-brand" }, brand), /* @__PURE__ */ React3.createElement("div", { className: "va-auth-heading" }, /* @__PURE__ */ React3.createElement(Heading, { as: "h1", size: "3xl" }, title), description && /* @__PURE__ */ React3.createElement(Body, { size: "md" }, description)), /* @__PURE__ */ React3.createElement("div", { className: "va-auth-form" }, children), actions && /* @__PURE__ */ React3.createElement("div", { className: "va-auth-actions" }, actions), footer && /* @__PURE__ */ React3.createElement("div", { className: "va-auth-footer" }, footer));
}

// src/additional.jsx
import React4, { useState as useState3, useEffect as useEffect3, useRef as useRef2, useId as useId3 } from "react";
function useValue(value, initial, onChange, ref) {
  const [local, set] = useState3(initial);
  useFormReset(ref, () => set(initial));
  return [value === void 0 ? local : value, (next) => {
    if (value === void 0) set(next);
    onChange?.(next);
  }];
}
var normalize = (options) => options.map((o) => typeof o === "string" ? { label: o, value: o } : o);
function move(items, current, key) {
  const enabled = items.map((o, i2) => o.disabled ? -1 : i2).filter((i2) => i2 >= 0);
  if (!enabled.length) return -1;
  if (key === "Home") return enabled[0];
  if (key === "End") return enabled.at(-1);
  const i = enabled.indexOf(current);
  return enabled[(i < 0 ? key === "ArrowUp" ? enabled.length - 1 : 0 : i + (key === "ArrowUp" ? -1 : 1) + enabled.length) % enabled.length];
}
function useScroll(open, id, index) {
  useEffect3(() => {
    if (open && index >= 0) document.getElementById(id + "-" + index)?.scrollIntoView({ block: "nearest" });
  }, [open, id, index]);
}
function useOutside(root, open, close) {
  useEffect3(() => {
    if (!open) return;
    const outside = (e) => {
      if (!root.current?.contains(e.target)) close();
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
    };
  }, [open, close, root]);
}
function Skeleton({ lines = 3, avatar = false, animated = true, label = "Loading content" }) {
  return /* @__PURE__ */ React4.createElement("div", { className: "vx-skeleton", role: "status", "aria-label": label, "data-animated": animated }, avatar && /* @__PURE__ */ React4.createElement("i", null), /* @__PURE__ */ React4.createElement("div", null, Array.from({ length: Math.max(1, lines) }, (_, i) => /* @__PURE__ */ React4.createElement("i", { key: i }))));
}
function Spinner({ size = "md", label = "Loading", showLabel = true, brand = false }) {
  return /* @__PURE__ */ React4.createElement("span", { className: "vx-spinner", role: "status", "aria-label": label, "data-brand": brand }, /* @__PURE__ */ React4.createElement(Icon, { name: "Loader", size: { sm: 16, md: 20, lg: 24 }[size], className: "lu-spin" }), showLabel && /* @__PURE__ */ React4.createElement("span", null, label));
}
function EmptyState({ title, description, icon = "Folder", action }) {
  return /* @__PURE__ */ React4.createElement("div", { className: "vx-empty" }, icon && /* @__PURE__ */ React4.createElement("span", null, /* @__PURE__ */ React4.createElement(Icon, { name: icon, size: 24 })), /* @__PURE__ */ React4.createElement("strong", null, title), description && /* @__PURE__ */ React4.createElement("p", null, description), action && /* @__PURE__ */ React4.createElement("div", null, action));
}
function Panel({ kind, open, onClose, inline, title, side, children, footer }) {
  const ref = useRef2(null), id = useId3();
  useEffect3(() => {
    const el = ref.current;
    if (inline || !el) return;
    if (open && !el.open) {
      el.showModal();
      el.querySelector("[role=combobox]")?.focus();
    }
    if (!open && el.open) el.close();
  }, [open, inline]);
  const Shell = inline ? "section" : "dialog";
  if (inline && !open) return null;
  return /* @__PURE__ */ React4.createElement(
    Shell,
    {
      ref,
      className: "vx-panel vx-" + kind,
      "data-inline": inline,
      "data-side": side,
      "aria-labelledby": id,
      onCancel: (e) => {
        e.preventDefault();
        onClose?.();
      },
      onClick: (e) => {
        if (!inline && e.target === ref.current) onClose?.();
      }
    },
    /* @__PURE__ */ React4.createElement("div", { className: "vx-panel-inner" }, /* @__PURE__ */ React4.createElement("div", { className: "vx-head" }, /* @__PURE__ */ React4.createElement("strong", { id }, title), onClose && /* @__PURE__ */ React4.createElement(CloseButton, { onClick: onClose })), /* @__PURE__ */ React4.createElement("div", { className: "vx-panel-body" }, children), footer && /* @__PURE__ */ React4.createElement("div", { className: "vx-foot" }, footer))
  );
}
function Drawer({ side = "right", ...props }) {
  return /* @__PURE__ */ React4.createElement(Panel, { ...props, kind: "drawer", side });
}
function Options({ items, active, id, choose, setActive, selected = [], multiple = false, label, empty }) {
  return /* @__PURE__ */ React4.createElement("div", { id, role: "listbox", "aria-label": label, "aria-multiselectable": multiple || void 0, className: "vx-options" }, !items.length && /* @__PURE__ */ React4.createElement("span", { role: "status" }, empty), items.map((o, i) => /* @__PURE__ */ React4.createElement(
    "button",
    {
      id: id + "-" + i,
      type: "button",
      key: o.value,
      role: "option",
      tabIndex: -1,
      disabled: o.disabled,
      "data-active": i === active,
      "aria-selected": selected.includes(o.value),
      onPointerMove: () => {
        if (!o.disabled) setActive(i);
      },
      onMouseDown: (e) => e.preventDefault(),
      onClick: () => choose(i)
    },
    o.icon && /* @__PURE__ */ React4.createElement(Icon, { name: o.icon, size: 18 }),
    /* @__PURE__ */ React4.createElement("span", null, o.label),
    selected.includes(o.value) ? /* @__PURE__ */ React4.createElement(Icon, { name: "Check", size: 16 }) : o.shortcut && /* @__PURE__ */ React4.createElement("kbd", null, o.shortcut)
  )));
}
function CommandMenu({ items, title = "Commands", placeholder = "Search commands", empty = "No commands found", open, inline = false, onClose, onSelect }) {
  const id = useId3(), [query, search] = useState3(""), [active, highlight] = useState3(0);
  const matches = items.filter((o) => o.label.toLowerCase().includes(query.trim().toLowerCase()));
  const index = matches[active] && !matches[active].disabled ? active : move(matches, -1, "Home");
  useEffect3(() => {
    if (!open) {
      search("");
      highlight(0);
    }
  }, [open]);
  useScroll(open && !inline, id, index);
  function run(i) {
    const item = matches[i];
    if (!item || item.disabled) return;
    onClose?.();
    onSelect?.(item.value);
    item.onClick?.();
  }
  return /* @__PURE__ */ React4.createElement(Panel, { kind: "commands", ...{ inline, open, onClose, title } }, /* @__PURE__ */ React4.createElement(
    TextInput,
    {
      icon: "Search",
      role: "combobox",
      autoFocus: !inline,
      "aria-label": placeholder,
      placeholder,
      "aria-controls": id,
      "aria-expanded": true,
      "aria-autocomplete": "list",
      "aria-activedescendant": index < 0 ? void 0 : id + "-" + index,
      value: query,
      onChange: (e) => {
        search(e.target.value);
        highlight(0);
      },
      onKeyDown: (e) => {
        if (e.nativeEvent.isComposing) return;
        if (["ArrowUp", "ArrowDown", "Home", "End"].includes(e.key)) {
          e.preventDefault();
          highlight(move(matches, index, e.key));
        }
        if (e.key === "Enter") {
          e.preventDefault();
          run(index);
        }
        if (e.key === "Escape" && inline) onClose?.();
      }
    }
  ), /* @__PURE__ */ React4.createElement(Options, { items: matches, active: index, id, setActive: highlight, choose: run, label: title, empty }));
}
function Popup({ label, children, items, onSelect, defaultOpen = false, open, onOpenChange, align = "start", disabled = false, inline = false, title }) {
  const root = useRef2(null), trigger = useRef2(null), anchor = useRef2(null), id = useId3();
  const [visible, set] = useValue(open, defaultOpen, onOpenChange, trigger);
  const shown = visible && !disabled, context = !!items;
  const [point, setPoint] = useState3(null);
  const dismiss = () => set(false);
  const close = () => {
    dismiss();
    trigger.current?.focus();
  };
  useOutside(root, shown && !inline, dismiss);
  useMenuPlacement(root, point ? anchor : trigger, shown && !inline, ".vx-popup-body", { align });
  useEffect3(() => {
    if (!shown || inline) return;
    const body = root.current.querySelector(".vx-popup-body");
    (body.querySelector("button:not(:disabled),input:not(:disabled),a[href]") || body).focus({ preventScroll: true });
  }, [shown, inline, point]);
  const reveal = (e) => {
    if (disabled) return;
    e.preventDefault();
    setPoint(e.type === "contextmenu" && e.clientX ? { left: e.clientX, top: e.clientY } : null);
    set(true);
  };
  return /* @__PURE__ */ React4.createElement(
    "div",
    {
      className: "vx-popup",
      ref: root,
      "data-inline": inline,
      onKeyDown: (e) => {
        if (shown && e.key === "Escape") {
          e.preventDefault();
          e.stopPropagation();
          close();
        }
      }
    },
    /* @__PURE__ */ React4.createElement(
      Button,
      {
        variant: "secondary",
        ref: trigger,
        disabled,
        "aria-expanded": shown,
        "aria-controls": shown ? id : void 0,
        "aria-haspopup": context ? "menu" : "dialog",
        endIcon: context ? "DotsHorizontal" : "ChevronDown",
        onClick: (e) => shown ? close() : reveal(e),
        onContextMenu: context ? reveal : void 0,
        onKeyDown: (e) => {
          if (context && (e.key === "ContextMenu" || e.key === "F10" && e.shiftKey || e.key === "ArrowDown")) reveal(e);
        }
      },
      label
    ),
    point && /* @__PURE__ */ React4.createElement("i", { ref: anchor, style: { position: "fixed", ...point, width: 1, height: 1, pointerEvents: "none" } }),
    shown && (context ? /* @__PURE__ */ React4.createElement(
      Menu,
      {
        className: "lu-menu vx-popup-body",
        id,
        "aria-label": label,
        items,
        onSelect: (value) => {
          close();
          onSelect?.(value);
        }
      }
    ) : /* @__PURE__ */ React4.createElement("div", { id, className: "vx-popup-body vx-popover", role: "dialog", tabIndex: -1, "aria-label": label }, title && /* @__PURE__ */ React4.createElement("strong", null, title), children))
  );
}
function Popover(props) {
  return /* @__PURE__ */ React4.createElement(Popup, { ...props });
}
function ContextMenu({ items, ...props }) {
  return /* @__PURE__ */ React4.createElement(Popup, { ...props, items });
}
function Picker({ multiple = false, options, label, placeholder = "Search options", value, defaultValue, onChange, disabled = false, error, hint, name, required = false, empty = "No matches", defaultOpen = false, inline = false, open: controlledOpen, onOpenChange }) {
  const root = useRef2(null), input = useRef2(null), id = useId3();
  const [current, commit] = useValue(value, defaultValue ?? (multiple ? [] : ""), onChange, input);
  const [query, search] = useState3(""), [open, expand] = useValue(controlledOpen, defaultOpen, onOpenChange, input), [active, highlight] = useState3(-1);
  const selected = multiple ? current : [current], entries = normalize(options);
  const matches = entries.filter((o) => o.label.toLowerCase().includes(query.trim().toLowerCase()));
  const shown = open && !disabled;
  const close = () => {
    expand(false);
    search("");
    highlight(-1);
  };
  useOutside(root, shown && !inline, close);
  useMenuPlacement(root, root, shown && !inline, ".vx-options", { matchWidth: true });
  useScroll(shown && !inline, id, active);
  useEffect3(() => {
    if (!shown) {
      search("");
      highlight(-1);
    }
  }, [shown]);
  useFormReset(input, close);
  useEffect3(() => {
    input.current?.setCustomValidity(required && !selected.some(Boolean) ? "Choose an option from the list." : "");
  }, [required, current]);
  function choose(i) {
    const o = matches[i];
    if (!o || o.disabled) return;
    if (multiple) {
      commit(current.includes(o.value) ? current.filter((v) => v !== o.value) : [...current, o.value]);
      search("");
      highlight(entries.indexOf(o));
      input.current?.focus();
    } else {
      commit(o.value);
      close();
    }
  }
  const display = multiple ? "" : entries.find((o) => o.value === current)?.label || "";
  return /* @__PURE__ */ React4.createElement("div", { className: "vx-picker", ref: root, "data-inline": inline }, /* @__PURE__ */ React4.createElement(
    TextInput,
    {
      ref: input,
      label,
      icon: "Search",
      endIcon: "ChevronDown",
      disabled,
      error,
      hint,
      "aria-required": required,
      role: "combobox",
      "aria-expanded": shown,
      "aria-controls": shown ? id : void 0,
      "aria-autocomplete": "list",
      autoComplete: "off",
      "aria-activedescendant": shown && matches[active] ? id + "-" + active : void 0,
      placeholder,
      value: shown ? query : display,
      onClick: () => expand(true),
      onFocus: (e) => e.target.select(),
      onChange: (e) => {
        const text = e.target.value;
        search(text);
        expand(true);
        highlight(move(entries.filter((o) => o.label.toLowerCase().includes(text.trim().toLowerCase())), -1, "Home"));
      },
      onKeyDown: (e) => {
        if (e.nativeEvent.isComposing) return;
        if (e.key === "Escape" && shown) {
          e.stopPropagation();
          e.preventDefault();
          close();
        }
        if (e.key === "Tab" && shown) close();
        if (["ArrowDown", "ArrowUp"].includes(e.key) || shown && ["Home", "End"].includes(e.key)) {
          e.preventDefault();
          expand(true);
          highlight(move(matches, active, e.key));
        }
        if (e.key === "Enter" && shown) {
          e.preventDefault();
          choose(active);
        }
        if (e.key === "Backspace" && multiple && !query && current.length) commit(current.slice(0, -1));
      }
    }
  ), multiple && current.length > 0 && /* @__PURE__ */ React4.createElement("div", { className: "vx-tags" }, current.map((v) => /* @__PURE__ */ React4.createElement(
    Tag,
    {
      key: v,
      size: "sm",
      removeLabel: "Remove " + v,
      onRemove: disabled ? void 0 : () => commit(current.filter((n) => n !== v))
    },
    entries.find((o) => o.value === v)?.label || v
  ))), name && selected.map((v) => /* @__PURE__ */ React4.createElement("input", { key: v, type: "hidden", name, value: v, disabled })), shown && /* @__PURE__ */ React4.createElement(Options, { items: matches, ...{ active, id, choose, label, empty, multiple, selected }, setActive: highlight }));
}
function Combobox(props) {
  return /* @__PURE__ */ React4.createElement(Picker, { ...props });
}
function MultiSelect(props) {
  return /* @__PURE__ */ React4.createElement(Picker, { ...props, multiple: true });
}
function NumberInput({ label, min, max, step = 1, value, defaultValue, onChange, disabled = false, name, error, hint, required }) {
  const ref = useRef2(null);
  const [amount, commit] = useValue(value, defaultValue ?? null, onChange, ref);
  function adjust(direction) {
    const el = ref.current;
    if (direction > 0) el.stepUp();
    else el.stepDown();
    if (Number.isFinite(el.valueAsNumber)) commit(el.valueAsNumber);
  }
  return /* @__PURE__ */ React4.createElement("div", { className: "vx-number" }, /* @__PURE__ */ React4.createElement(
    TextInput,
    {
      ref,
      type: "number",
      ...{ min, max, step, disabled, label, name, error, hint, required },
      value: amount ?? "",
      onChange: (e) => commit(e.target.value === "" ? null : e.target.valueAsNumber),
      suffix: /* @__PURE__ */ React4.createElement(React4.Fragment, null, /* @__PURE__ */ React4.createElement(IconButton, { icon: "Minus", size: "sm", variant: "ghost-secondary", label: "Decrease " + label, disabled: disabled || amount != null && amount <= min, onClick: () => adjust(-1) }), /* @__PURE__ */ React4.createElement(IconButton, { icon: "Plus", size: "sm", variant: "ghost-secondary", label: "Increase " + label, disabled: disabled || amount != null && amount >= max, onClick: () => adjust(1) }))
    }
  ));
}
function OTPInput({ label = "Verification code", length = 6, value, defaultValue = "", onChange, onComplete, disabled = false, masked = false, name, hint, error, required }) {
  const ref = useRef2(null), id = useId3();
  const [code, commit] = useValue(value, defaultValue, onChange, ref);
  const [cursor, setCursor] = useState3(0);
  const clean = (text) => String(text).replace(/[^0-9]/g, "").slice(0, length);
  const digits = clean(code);
  function update(text) {
    const next = clean(text);
    commit(next);
    setCursor(next.length);
    if (next.length === length && next !== digits) onComplete?.(next);
  }
  return /* @__PURE__ */ React4.createElement("div", { className: "vx-otp lu-field", "data-disabled": disabled }, /* @__PURE__ */ React4.createElement("label", { htmlFor: id, className: "lu-field-label", onClick: (e) => e.preventDefault() }, label), /* @__PURE__ */ React4.createElement("div", { className: "vx-digits", style: { maxWidth: length * 48 + (length - 1) * 8 + "px" } }, /* @__PURE__ */ React4.createElement(
    "input",
    {
      id,
      ref,
      ...{ disabled, name, required },
      value: digits,
      type: masked ? "password" : "text",
      inputMode: "numeric",
      autoComplete: "one-time-code",
      pattern: "[0-9]{" + length + "}",
      "aria-invalid": !!error,
      "aria-describedby": hint || error ? id + "-hint" : void 0,
      onSelect: (e) => setCursor(e.currentTarget.selectionStart),
      onChange: (e) => update(e.target.value),
      onClick: (e) => {
        const box = e.target.getBoundingClientRect();
        const i = Math.min(Math.floor((e.clientX - box.left) / box.width * length), digits.length);
        e.target.setSelectionRange(i, i + 1);
        setCursor(i);
      },
      onPaste: (e) => {
        e.preventDefault();
        update(e.clipboardData.getData("text"));
      }
    }
  ), Array.from({ length }, (_, i) => /* @__PURE__ */ React4.createElement("span", { key: i, "aria-hidden": "true", "data-current": i === Math.min(cursor, length - 1) }, masked && digits[i] ? "\u2022" : digits[i]))), (hint || error) && /* @__PURE__ */ React4.createElement("span", { className: "lu-field-hint", id: id + "-hint", "data-error": !!error }, error || hint));
}
function Slider({ label, min = 0, max = 100, step = 1, value, defaultValue, onChange, disabled = false, showValue = true, suffix = "", name }) {
  const ref = useRef2(null), id = useId3();
  const [amount, commit] = useValue(value, defaultValue ?? min, onChange, ref);
  const shown = Math.max(min, Math.min(amount, max));
  return /* @__PURE__ */ React4.createElement("div", { className: "vx-slider", "data-disabled": disabled }, /* @__PURE__ */ React4.createElement("div", { className: "vx-head" }, /* @__PURE__ */ React4.createElement("label", { htmlFor: id, onClick: (e) => e.preventDefault() }, label), showValue && /* @__PURE__ */ React4.createElement("output", { htmlFor: id }, shown, suffix)), /* @__PURE__ */ React4.createElement(
    "input",
    {
      type: "range",
      id,
      ref,
      ...{ min, max, step, disabled, name },
      value: shown,
      "aria-valuetext": shown + suffix,
      style: { "--vx-level": (shown - min) / Math.max(max - min, Number.EPSILON) * 100 + "%" },
      onChange: (e) => commit(e.target.valueAsNumber)
    }
  ));
}
function SegmentedControl({ label, options, value, defaultValue, onChange, disabled = false, name, fullWidth = false }) {
  const ref = useRef2(null), id = useId3(), items = normalize(options);
  const [selected, commit] = useValue(value, defaultValue ?? items.find((o) => !o.disabled)?.value, onChange, ref);
  return /* @__PURE__ */ React4.createElement("div", { role: "radiogroup", "aria-label": label, className: "vx-segments", "data-full": fullWidth }, items.map((o, i) => /* @__PURE__ */ React4.createElement("label", { key: o.value }, /* @__PURE__ */ React4.createElement("input", { ref: i === 0 ? ref : null, type: "radio", name: name || id, disabled: disabled || o.disabled, value: o.value, checked: selected === o.value, onChange: () => commit(o.value) }), /* @__PURE__ */ React4.createElement("span", null, o.icon && /* @__PURE__ */ React4.createElement(Icon, { name: o.icon, size: 16 }), o.label))));
}
var twoDigits = (n) => String(n).padStart(2, "0");
function timeSeconds(text) {
  if (!/^([01]\d|2[0-3]):[0-5]\d(:[0-5]\d)?$/.test(text)) return null;
  const [h, m, s = 0] = text.split(":").map(Number);
  return h * 3600 + m * 60 + s;
}
var timeUnits = [3600, 60, 1];
var timePart = (seconds, index) => Math.floor(seconds / timeUnits[index]) % (index ? 60 : 24);
function TimePicker({ label = "Time", value, defaultValue = "", onChange, name, disabled, min, max, step = 60, hint, error, required }) {
  const root = useRef2(null), input = useRef2(null), menu = useRef2(null), id = useId3();
  const [time, commit] = useValue(value, defaultValue, onChange, input);
  const [draft, setDraft] = useState3(null), [expanded, setExpanded] = useState3(false);
  const open = expanded && !disabled;
  const low = timeSeconds(min) ?? 0, high = timeSeconds(max) ?? 86399;
  const interval = step > 0 ? Math.max(1, Math.round(step)) : 60;
  const seconds = interval % 60 !== 0 || low % 60 !== 0 || time?.length === 8;
  const units = seconds ? timeUnits : timeUnits.slice(0, 2);
  const format = (n) => units.map((_, i) => twoDigits(timePart(n, i))).join(":");
  const current = timeSeconds(time);
  const close = () => setExpanded(false);
  useOutside(root, open, close);
  const anchor = useRef2(null);
  React4.useLayoutEffect(() => {
    anchor.current = input.current.closest(".lu-input-wrap");
  }, []);
  useMenuPlacement(root, anchor, open, ".vx-time-menu");
  useFormReset(input, () => {
    setDraft(null);
    close();
  });
  useEffect3(() => {
    if (disabled) {
      setDraft(null);
      close();
    }
  }, [disabled]);
  function option(index, part) {
    const base = current ?? low, unit = timeUnits[index];
    const start = base - base % (unit * (index ? 60 : 24)) + part * unit;
    const preferred = start + base % unit;
    const ranges = low <= high ? [[low, high]] : [[0, high], [low, 86399]];
    for (const [a, b] of ranges) {
      const first = Math.ceil((Math.max(start, a) - low) / interval);
      const last = Math.floor((Math.min(start + unit - 1, b) - low) / interval);
      if (first <= last) return low + interval * Math.max(first, Math.min(last, Math.round((preferred - low) / interval)));
    }
    return null;
  }
  const valid = (n) => n !== null && (low <= high ? n >= low && n <= high : n >= low || n <= high) && (n - low) % interval === 0;
  const edit = draft ?? time;
  const invalid = !!edit && !valid(timeSeconds(edit));
  const editing = draft !== null;
  React4.useLayoutEffect(() => {
    if (editing && document.activeElement === input.current) input.current.select();
  }, [editing]);
  React4.useLayoutEffect(() => {
    input.current.setCustomValidity(invalid ? "Enter a valid time in " + (seconds ? "HH:mm:ss" : "HH:mm") + " format." : "");
  }, [invalid, seconds]);
  React4.useLayoutEffect(() => {
    if (!open) return;
    for (const column of menu.current.querySelectorAll("[role=group]")) {
      const item = column.querySelector("[aria-pressed=true]");
      if (item) column.scrollTop = item.offsetTop - (column.clientHeight - item.offsetHeight) / 2;
    }
  }, [open, current]);
  function finish() {
    close();
    input.current.focus();
  }
  const display = current === null ? "" : new Date(2e3, 0, 1, 0, 0, current).toLocaleTimeString(void 0, {
    hour: "2-digit",
    minute: "2-digit",
    second: seconds ? "2-digit" : void 0
  });
  return /* @__PURE__ */ React4.createElement(
    "div",
    {
      className: "vx-time",
      ref: root,
      onClick: (e) => {
        if (!disabled && e.target.closest(".lu-input-wrap")) {
          input.current.focus();
          setExpanded(true);
        }
      },
      onKeyDown: (e) => {
        if (open && e.key === "Escape") {
          e.preventDefault();
          e.stopPropagation();
          finish();
        }
      },
      onBlur: (e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) close();
      }
    },
    /* @__PURE__ */ React4.createElement(
      TextInput,
      {
        ref: input,
        endIcon: "Clock",
        ...{ label, disabled, hint, error, required },
        autoComplete: "off",
        placeholder: seconds ? "HH:mm:ss" : "HH:mm",
        value: draft ?? display,
        "aria-haspopup": "dialog",
        "aria-controls": open ? id : void 0,
        "aria-invalid": invalid || !!error,
        onFocus: () => setDraft(time),
        onBlur: () => {
          if (!invalid) setDraft(null);
        },
        onKeyDown: (e) => {
          if (e.key === "ArrowDown") {
            e.preventDefault();
            setExpanded(true);
            requestAnimationFrame(() => menu.current?.querySelector("[aria-pressed=true],button:not(:disabled)")?.focus());
          }
          if (e.key === "Enter" && open) {
            e.preventDefault();
            finish();
          }
        },
        onChange: (e) => {
          const next = e.target.value;
          setDraft(next);
          if (!next || valid(timeSeconds(next))) commit(next);
        }
      }
    ),
    name && /* @__PURE__ */ React4.createElement("input", { type: "hidden", name, disabled, value: time }),
    open && /* @__PURE__ */ React4.createElement("div", { className: "vx-time-menu vx-options", role: "dialog", "aria-label": "Choose time", id, ref: menu }, /* @__PURE__ */ React4.createElement("div", { className: "vx-time-columns" }, units.map((_, index) => {
      const title = ["Hour", "Minute", "Second"][index];
      return /* @__PURE__ */ React4.createElement("div", { key: title }, /* @__PURE__ */ React4.createElement("strong", null, title), /* @__PURE__ */ React4.createElement("div", { role: "group", "aria-label": title }, Array.from({ length: index ? 60 : 24 }, (_2, part) => {
        const next = option(index, part);
        if (next === null) return null;
        const active = current !== null && timePart(current, index) === part;
        return /* @__PURE__ */ React4.createElement(
          "button",
          {
            key: part,
            type: "button",
            "aria-pressed": active,
            tabIndex: active || current === null && part === timePart(low, index) ? 0 : -1,
            onKeyDown: (e) => {
              const btn = e.currentTarget;
              const target = {
                ArrowDown: btn.nextElementSibling,
                ArrowUp: btn.previousElementSibling,
                Home: btn.parentElement.firstElementChild,
                End: btn.parentElement.lastElementChild
              }[e.key];
              if (target) {
                e.preventDefault();
                target.focus();
              }
            },
            onClick: () => {
              setDraft(null);
              commit(format(next));
            }
          },
          twoDigits(part)
        );
      })));
    })), /* @__PURE__ */ React4.createElement("div", { className: "vx-time-actions" }, /* @__PURE__ */ React4.createElement(Button, { size: "sm", onClick: finish }, "Done")))
  );
}
export {
  Accordion,
  ActionPanel,
  Alert,
  ApplicationCard,
  ApplicationChart,
  ApplicationDialog,
  ApplicationFooter,
  ApplicationHeader,
  ApplicationNotification,
  ApplicationShell,
  ApplicationSidebar,
  ApplicationTable,
  AuthenticationCard,
  Avatar,
  AvatarGroup,
  Badge,
  Banner,
  Body,
  Breadcrumb,
  Button,
  ChartCard,
  Checkbox,
  CloseButton,
  Combobox,
  CommandMenu,
  ContextMenu,
  CounterBadge,
  DatePickerMenu,
  Datepicker,
  DesignSystemProvider,
  Divider,
  Drawer,
  Dropdown,
  EmptyState,
  Field,
  FileProgressCard,
  FileUploader,
  FlyoutMenu,
  Heading,
  Icon,
  IconButton,
  InlineLabel,
  InlineText,
  Logo,
  Menu,
  MetricCard,
  Modal,
  MultiSelect,
  Navigation,
  NavigationMenuButton,
  NumberInput,
  OTPInput,
  Pagination,
  Paragraph,
  Popover,
  ProgressBar,
  Radio,
  RadioCardGroup,
  RadiusScope,
  Rating,
  SegmentedControl,
  Select,
  SidebarNavigation,
  Skeleton,
  Slider,
  Sparkline,
  Spinner,
  StackedList,
  Step,
  Table,
  Tabs,
  Tag,
  Text,
  TextArea,
  TextInput,
  TimePicker,
  Toast,
  Toggle,
  Tooltip,
  componentVariants,
  iconData,
  iconNames,
  radiusTokens,
  stepLayouts,
  layouts as tagLayouts,
  textStyles,
  toastLayouts,
  useDesignSystem
};
