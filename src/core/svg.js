const NS = "http://www.w3.org/2000/svg";

/** Appends one SVG element to `parent` and hands it back. */
export function svgEl(parent, name, attrs = {}, text) {
  const el = document.createElementNS(NS, name);
  for (const k in attrs) el.setAttribute(k, attrs[k]);
  if (text != null) el.textContent = text;
  parent.appendChild(el);
  return el;
}

/** A new drawing in `host`, in place of whatever it held. */
export function drawingIn(host, label) {
  host.textContent = "";
  return svgEl(host, "svg", { role: "img", "aria-label": label });
}

/**
 * A label inside a plot. It stands on a plate of the ground colour (`ko`)
 * cut to its own box, so no rule runs through a word.
 */
export function plateLabel(svg, cls, attrs, text) {
  const el = svgEl(svg, "text", { class: cls, ...attrs }, text);
  const b = el.getBBox();
  const plate = svgEl(svg, "rect", { class: "ko", x: b.x - 5, y: b.y - 1, width: b.width + 10, height: b.height + 2 });
  svg.insertBefore(plate, el);
  return el;
}
