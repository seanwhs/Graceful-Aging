import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { BOOK } from "@/lib/content";
import { asset, fixHtml } from "@/lib/utils";
import { useReadChapters } from "@/lib/storage";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function ChapterPage() {
  const { slug } = useParams();
  const { read, toggle } = useReadChapters();
  const i = BOOK.chapters.findIndex((c) => c.slug === slug);
  if (i < 0) return <div className="p-16 text-center"><Link to="/book" className="text-primary underline">Back to chapters</Link></div>;
  const c = BOOK.chapters[i], prev = BOOK.chapters[i - 1], next = BOOK.chapters[i + 1], done = read.includes(c.n);
  return (
    <article className="mx-auto max-w-3xl px-4 py-10">
      <Link to="/book" className="text-sm text-primary hover:underline">← All chapters</Link>
      <p className="mt-4 font-semibold text-primary">Chapter {c.n} of 18</p>
      <h1 className="text-4xl leading-tight">{c.title}</h1>
      {c.image && <figure className="my-6"><img src={asset(c.image)} alt={c.imageCaption} className="w-full rounded-2xl shadow" />{c.imageCaption && <figcaption className="mt-2 text-center text-sm italic text-muted-foreground">{c.imageCaption}</figcaption>}</figure>}
      <Tabs defaultValue="book" key={c.slug}>
        <TabsList><TabsTrigger value="book">📖 Read the book</TabsTrigger><TabsTrigger value="workbook">✏️ Do the workbook</TabsTrigger></TabsList>
        <TabsContent value="book"><div className="book-prose" dangerouslySetInnerHTML={{ __html: fixHtml(c.html) }} /></TabsContent>
        <TabsContent value="workbook"><div className="book-prose" dangerouslySetInnerHTML={{ __html: fixHtml(c.workbookHtml) }} /><p className="mt-6 text-sm text-muted-foreground">Tip: print this page (Ctrl/⌘ + P) to write in the blanks by hand.</p></TabsContent>
      </Tabs>
      <div className="mt-10 flex justify-center"><Button variant={done ? "secondary" : "default"} size="lg" onClick={() => toggle(c.n)}><Check /> {done ? "Finished — tap to undo" : "Mark chapter as finished"}</Button></div>
      <nav className="mt-10 flex justify-between gap-4 border-t pt-6" aria-label="Chapter navigation">
        {prev ? <Button asChild variant="outline"><Link to={`/book/${prev.slug}`}><ArrowLeft /> {prev.n}. {prev.title.slice(0, 22)}…</Link></Button> : <span />}
        {next ? <Button asChild><Link to={`/book/${next.slug}`}>{next.n}. {next.title.slice(0, 22)}… <ArrowRight /></Link></Button> : <Button asChild><Link to="/book">Finish 🌿</Link></Button>}
      </nav>
      {!next && <div className="book-prose mt-10 rounded-2xl border bg-card p-6" dangerouslySetInnerHTML={{ __html: fixHtml(BOOK.letter) }} />}
    </article>
  );
}
