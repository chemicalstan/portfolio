// The notebook uses the site's navigation, form, timeline and text styles.
export const e = React.createElement;
export const { useState } = React;

export function Chapters({ label, options, value, onChange }) {
  return e(
    "nav",
    { className: "chapters section-links", "aria-label": label },
    options.map(([key, name]) =>
      e(
        "button",
        {
          key,
          "aria-pressed": key === value,
          onClick: () => onChange(key),
        },
        name,
      ),
    ),
    e(
      "select",
      { value, "aria-label": label, onChange: (event) => onChange(event.target.value) },
      options.map(([key, name]) => e("option", { key, value: key }, name)),
    ),
  );
}

export function Note({ id, title, meta, expanded, onToggle, children }) {
  const [open, setOpen] = useState(false);
  const visible = expanded ?? open;
  return e(
    "article",
    { id, className: "note" },
    e(
      "h4",
      null,
      e(
        "button",
        {
          "aria-expanded": visible,
          onClick: onToggle ?? (() => setOpen(!open)),
        },
        e("span", null, title),
        e("i", { className: visible ? "fa fa-minus" : "fa fa-plus", "aria-hidden": true }),
      ),
    ),
    meta && e("div", { className: "blog-post-meta" }, meta),
    visible && e("div", { className: "note-body" }, children),
  );
}

export function Fields({ items }) {
  return e(
    "dl",
    { className: "fields" },
    items.map(([name, value]) => e("div", { key: name }, e("dt", null, name), e("dd", null, value))),
  );
}

export function List({ items }) {
  return e(
    "ul",
    { className: "disc" },
    items.map((text) => e("li", { key: text }, text)),
  );
}

export function Topic({ title, children }) {
  return e(
    "section",
    { className: "topic" },
    e("div", { className: "resume-header" }, e("h2", null, title)),
    children,
  );
}
