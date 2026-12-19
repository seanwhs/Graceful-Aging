import book from "@/content/book.json";
import library from "@/content/library.json";

export type Chapter = { n: number; title: string; slug: string; image: string | null; imageCaption: string; summary: string; html: string; workbookHtml: string };
export type LibItem = { id: string; category: string; title: string; description: string; author: string; tags: string[]; kind: "pdf" | "markdown" | "video" | "audio" | "images" | "embed" | "link" | "file"; src: string; href?: string; cover: string | null; pages?: string[]; addedAt: number; size?: number };

export const BOOK = book as unknown as { title: string; subtitle: string; author: string; cover: string; howItWorks: string; safety: string; letter: string; trackersHtml: string; chapters: Chapter[] };
export const LIBRARY = library as unknown as { generatedAt: string; items: LibItem[] };

export const CATEGORIES = [
  { id: "books", label: "Books", icon: "BookOpen", blurb: "Full-length books to read or download." },
  { id: "docs", label: "Documents", icon: "FileText", blurb: "Guides, checklists and printable sheets." },
  { id: "comics", label: "Comics", icon: "Smile", blurb: "Gentle cartoons and picture stories." },
  { id: "videos", label: "Videos", icon: "Play", blurb: "Watch, stretch and learn along." },
  { id: "stories", label: "Stories", icon: "Feather", blurb: "Short tales of ageing with joy." },
] as const;
export const COMPANIONS = [
  { name: "Mochi", emoji: "🐱", line: "Move gently." },
  { name: "Boba", emoji: "🐰", line: "Rest without guilt." },
  { name: "Koko", emoji: "🐻", line: "Asking for help is a strength." },
  { name: "Pip", emoji: "🐦", line: "Notice one beautiful thing today." },
];
