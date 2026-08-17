import { jsx } from "react/jsx-runtime";
import { Star } from "lucide-react";
function StarRating({
  rating,
  onRate,
  size = 20
}) {
  return /* @__PURE__ */ jsx("div", { className: "flex items-center gap-0.5", children: [1, 2, 3, 4, 5].map((value) => /* @__PURE__ */ jsx(
    "button",
    {
      type: "button",
      disabled: !onRate,
      onClick: () => onRate?.(value),
      className: onRate ? "cursor-pointer" : "cursor-default",
      "aria-label": `${value} star`,
      children: /* @__PURE__ */ jsx(
        Star,
        {
          size,
          className: value <= Math.round(rating) ? "fill-amber-400 text-amber-400" : "fill-transparent text-stone-300"
        }
      )
    },
    value
  )) });
}
export {
  StarRating as S
};
