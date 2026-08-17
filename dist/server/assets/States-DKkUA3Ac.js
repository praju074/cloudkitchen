import { jsxs, jsx } from "react/jsx-runtime";
function EmptyState({
  icon,
  title,
  description,
  action
}) {
  return /* @__PURE__ */ jsxs("div", { className: "flex flex-col items-center justify-center rounded-2xl border border-dashed border-stone-300 bg-stone-50 px-6 py-14 text-center", children: [
    icon && /* @__PURE__ */ jsx("div", { className: "mb-3 text-stone-400", children: icon }),
    /* @__PURE__ */ jsx("h3", { className: "text-base font-semibold text-stone-800", children: title }),
    description && /* @__PURE__ */ jsx("p", { className: "mt-1 max-w-sm text-sm text-stone-500", children: description }),
    action && /* @__PURE__ */ jsx("div", { className: "mt-4", children: action })
  ] });
}
export {
  EmptyState as E
};
