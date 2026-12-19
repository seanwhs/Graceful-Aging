import { useEffect } from "react";
import { Link, NavLink, Route, Routes, useLocation } from "react-router-dom";
import { Leaf, Minus, Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import { useTextSize } from "@/lib/storage";
import { Button } from "@/components/ui/button";
import Home from "@/pages/Home";
import BookIndex from "@/pages/BookIndex";
import ChapterPage from "@/pages/ChapterPage";
import Trackers from "@/pages/Trackers";
import Library from "@/pages/Library";
import LibraryItemPage from "@/pages/LibraryItemPage";

const nav = [
  { to: "/book", label: "Book & Workbook" },
  { to: "/library", label: "Library" },
  { to: "/trackers", label: "Trackers" },
];

export default function App() {
  const { pathname } = useLocation();
  const { size, bigger, smaller } = useTextSize();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return (
    <div className="flex min-h-screen flex-col">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:m-2 focus:rounded-full focus:bg-card focus:px-4 focus:py-2">Skip to content</a>
      <header className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
          <Link to="/" className="flex items-center gap-2 font-serif text-xl font-semibold text-primary"><Leaf className="size-6" /> Active &amp; Graceful Aging</Link>
          <nav className="flex items-center gap-1" aria-label="Main">
            {nav.map((n) => (
              <NavLink key={n.to} to={n.to} className={({ isActive }) => cn("rounded-full px-4 py-2 text-sm font-medium hover:bg-accent", isActive && "bg-accent text-accent-foreground")}>{n.label}</NavLink>
            ))}
            <span className="ml-2 flex items-center gap-1 rounded-full border bg-card p-0.5" role="group" aria-label={`Text size ${size}`}>
              <Button variant="ghost" size="icon" className="size-8" onClick={smaller} aria-label="Smaller text"><Minus /></Button>
              <span className="text-xs font-semibold" aria-hidden>Aa</span>
              <Button variant="ghost" size="icon" className="size-8" onClick={bigger} aria-label="Larger text"><Plus /></Button>
            </span>
          </nav>
        </div>
      </header>
      <main id="main" className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/book" element={<BookIndex />} />
          <Route path="/book/:slug" element={<ChapterPage />} />
          <Route path="/trackers" element={<Trackers />} />
          <Route path="/library" element={<Library />} />
          <Route path="/library/:id" element={<LibraryItemPage />} />
          <Route path="*" element={<div className="mx-auto max-w-xl p-16 text-center"><h1 className="text-3xl">Page not found</h1><Button asChild className="mt-6"><Link to="/">Back home</Link></Button></div>} />
        </Routes>
      </main>
      <footer className="border-t bg-secondary/50">
        <div className="mx-auto max-w-6xl space-y-2 px-4 py-8 text-sm text-muted-foreground">
          <p><strong className="text-foreground">General information only.</strong> This site is not medical advice. 🔴 RED means stop and seek care — in Singapore, call <strong>995</strong> in an emergency.</p>
          <p>© 2026 Sean Wong · Singapore</p>
        </div>
      </footer>
    </div>
  );
}
