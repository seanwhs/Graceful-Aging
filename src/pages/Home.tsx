import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, Library as LibIcon, NotebookPen } from "lucide-react";
import { BOOK, COMPANIONS, LIBRARY } from "@/lib/content";
import { asset } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { LibraryCard } from "@/components/LibraryCard";

export default function Home() {
  const latest = LIBRARY.items.slice(0, 3);
  return (
    <>
      <section className="bg-gradient-to-b from-accent/60 to-background">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 md:grid-cols-2">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">A gentle guide for the second half of life</p>
            <h1 className="text-4xl font-semibold leading-tight md:text-5xl">{BOOK.title}</h1>
            <p className="mt-4 text-xl text-muted-foreground">{BOOK.subtitle}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg"><Link to="/book/01-you-are-a-production-system">Start Chapter 1 <ArrowRight /></Link></Button>
              <Button asChild size="lg" variant="outline"><Link to="/book">See all 18 chapters</Link></Button>
            </div>
          </div>
          <img src={asset(BOOK.cover)} alt="A peaceful morning on the balcony" className="rounded-3xl shadow-xl" />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <h2 className="mb-6 text-3xl">How it works</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {[
            { icon: BookOpen, t: "1. Read a chapter", d: "A clear idea, a short story and three things to try this week.", to: "/book" },
            { icon: NotebookPen, t: "2. Do the workbook", d: "Reflect and plan one tiny action. Read, then do — that rhythm is the secret.", to: "/book/01-you-are-a-production-system" },
            { icon: LibIcon, t: "3. Explore the library", d: "Books, comics, videos, documents and stories to keep you inspired.", to: "/library" },
          ].map(({ icon: I, t, d, to }) => (
            <Link key={t} to={to}><Card className="h-full transition-shadow hover:shadow-md"><CardHeader><I className="size-8 text-primary" /><CardTitle className="mt-2 text-xl">{t}</CardTitle><CardDescription className="text-base">{d}</CardDescription></CardHeader></Card></Link>
          ))}
        </div>
      </section>

      <section className="bg-secondary/50">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <h2 className="mb-2 text-3xl">Meet your companions</h2>
          <p className="mb-6 text-muted-foreground">They pop up in cartoons and callouts to keep hard topics soft.</p>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {COMPANIONS.map((c) => (
              <Card key={c.name} className="p-5 text-center"><div className="text-5xl">{c.emoji}</div><div className="mt-2 font-serif text-lg font-semibold">{c.name}</div><p className="text-sm text-muted-foreground">{c.line}</p></Card>
            ))}
          </div>
        </div>
      </section>

      {latest.length > 0 && (
        <section className="mx-auto max-w-6xl px-4 py-12">
          <div className="mb-6 flex items-end justify-between"><h2 className="text-3xl">New in the library</h2><Link to="/library" className="text-primary underline-offset-4 hover:underline">Browse all</Link></div>
          <div className="grid gap-4 md:grid-cols-3">{latest.map((i) => <LibraryCard key={i.id} item={i} />)}</div>
        </section>
      )}
    </>
  );
}
