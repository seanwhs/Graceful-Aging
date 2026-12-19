import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
export const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));
/** Prefix a content path (e.g. "img/x.webp") with the site's base URL (works on GitHub Pages sub-paths). */
export const asset = (p: string) => import.meta.env.BASE_URL + p.replace(/^\//, "");
/** Rewrite relative image URLs inside converted book HTML. */
export const fixHtml = (html: string) => html.replaceAll('src="img/', `src="${import.meta.env.BASE_URL}img/`);
