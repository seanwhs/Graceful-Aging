import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { CATEGORIES, LIBRARY } from "@/lib/content";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { LibraryCard } from "@/components/LibraryCard";

export default function Library() {
  const [cat, setCat] = useState("all");
  const [q, setQ] = useState("");
  const items = useMemo(() => LIBRARY.items.filter((i) => (cat === "all" || i.category === cat) && `${i.title} ${i.description} ${i.author} ${i.tags.join(" ")}`.toLowerCase().includes(q.toLowerCase())), [cat, q]);
  const blurb = CATEGORIES.find((c) => c.id === cat)?.blurb ?? "Everything in one place, newest first.";
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-4xl">Library</h1>
      <p className="mt-2 text-lg text-muted-foreground">{blurb}</p>
      <div className="mt-6 flex flex-wrap items-center gap-4">
        <Tabs value={cat} onValueChange={setCat}><TabsList><TabsTrigger value="all">All</TabsTrigger>{CATEGORIES.map((c) => <TabsTrigger key={c.id} value={c.id}>{c.label} <span className="text-xs opacity-60">{LIBRARY.items.filter((i) => i.category === c.id).length}</span></TabsTrigger>)}</TabsList></Tabs>
        <div className="relative min-w-60 flex-1"><Search className="pointer-events-none absolute left-4 top-3.5 size-4 text-muted-foreground" /><Input className="pl-10" placeholder="Search the library…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search the library" /></div>
      </div>
      {items.length ? <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{items.map((i) => <LibraryCard key={i.id} item={i} />)}</div> : <p className="mt-16 text-center text-muted-foreground">Nothing here yet. Add files to <code>public/library/</code> and push — see the README.</p>}
    </div>
  );
}
