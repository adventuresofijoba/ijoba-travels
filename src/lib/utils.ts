import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

const UUID_RE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** True if the URL param is a legacy database id rather than a slug. */
export function isUuid(value: string) {
  return UUID_RE.test(value);
}

export const SITE_URL = "https://www.ijoba.travel";
