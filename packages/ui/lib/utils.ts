import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getVariantClass(
  base: string,
  variant?: string,
  defaultVariant?: string
): string {
  if (!variant) return base;
  return cn(base, variant);
}
