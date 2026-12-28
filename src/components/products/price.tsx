import clsx from "clsx";
import { formatPrice, unitLabel } from "@/lib/format";
import type { PriceUnit } from "@/types";

export function Price({ min, max, unit, className }: { min: number; max: number; unit: PriceUnit; className?: string }) {
  if (!min) return <span className={className}>Wycena indywidualna</span>;
  return <span className={clsx("t-data", className)}>{max > min && "od "}<strong className="font-semibold">{formatPrice(min)}</strong> {unitLabel[unit]}</span>;
}
