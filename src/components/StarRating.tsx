import { Star } from "lucide-react";

export function StarRating({
  rating,
  onRate,
  size = 20,
}: {
  rating: number;
  onRate?: (value: number) => void;
  size?: number;
}) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((value) => (
        <button
          key={value}
          type="button"
          disabled={!onRate}
          onClick={() => onRate?.(value)}
          className={onRate ? "cursor-pointer" : "cursor-default"}
          aria-label={`${value} star`}
        >
          <Star
            size={size}
            className={value <= Math.round(rating) ? "fill-amber-400 text-amber-400" : "fill-transparent text-stone-300"}
          />
        </button>
      ))}
    </div>
  );
}
