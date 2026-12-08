// Compares components shown inside a container (a preview, a dialog, a catalog row) with a copy of themselves
// outside it. Any difference in direction, alignment, spacing, type or color means the container's styles reach
// inside. Paste it in the browser console (or run it with the browser tool), then call it with the selector of the
// shown components, for example: compareInPlace(".lib__use > *"). An empty result means they match.

window.compareInPlace = (selector) => {
  const props = [
    "display", "flexDirection", "flexWrap", "alignItems", "justifyContent", "textAlign",
    "paddingTop", "paddingRight", "paddingBottom", "paddingLeft",
    "marginTop", "marginRight", "marginBottom", "marginLeft", "rowGap", "columnGap",
    "fontSize", "fontWeight", "lineHeight", "fontFamily", "color", "listStyleType", "overflowWrap", "whiteSpace",
  ];
  // A flex or grid child is made block-level by its parent: not a difference worth reporting.
  const block = { "inline-flex": "flex", "inline-grid": "grid", inline: "block", "inline-block": "block" };
  const found = [];
  for (const root of document.querySelectorAll(selector)) {
    const holder = document.createElement("div");
    holder.style.cssText = "position:fixed;left:-9999px;top:0";
    const copy = root.cloneNode(true);
    // The same width, or container queries answer differently.
    copy.style.width = `${root.offsetWidth}px`;
    holder.appendChild(copy);
    document.body.appendChild(holder);
    const inPlace = [root, ...root.querySelectorAll("*")];
    const outside = [copy, ...copy.querySelectorAll("*")];
    inPlace.forEach((el, i) => {
      if (el.closest("svg") && el.tagName !== "svg") return;
      const a = getComputedStyle(el);
      const b = getComputedStyle(outside[i]);
      for (const prop of props) {
        // The container is allowed to place the component.
        if (i === 0 && prop.startsWith("margin")) continue;
        const [x, y] = prop === "display" ? [block[a[prop]] ?? a[prop], block[b[prop]] ?? b[prop]] : [a[prop], b[prop]];
        if (x !== y) found.push(`${el.getAttribute("class") ?? el.tagName}: ${prop} is ${x}, outside it is ${y}`);
      }
    });
    holder.remove();
  }
  return [...new Set(found)];
};
