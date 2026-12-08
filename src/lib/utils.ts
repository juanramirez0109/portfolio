import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

/** Resolves a file in /public so it works at a domain root or under a sub-path (e.g. GitHub Pages). */
export function asset(path: string): string {
  return `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`
}

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
