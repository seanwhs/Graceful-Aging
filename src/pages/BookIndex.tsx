import { Link } from "react-router-dom";
import { CheckCircle2 } from "lucide-react";
import { BOOK } from "@/lib/content";
import { asset, fixHtml } from "@/lib/utils";
import { useReadChapters } from "@/lib/storage";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function BookIndex() {
  const { read } = useReadChapters();
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-4xl">Book &amp; Workbook</h1>
      <p className="mt-2 text-lg text-muted-foreground">18 chapters. Each has the book, then the matching workbook page. {read.length > 0 && <strong className="text-primary">You've finished {read.length} of 18 🌱</strong>}</p>
      <div className="mt-6 rounded-2xl border bg-card p-6 shadow-sm"><div className="book-prose" dangerouslySetInnerHTML={{ __html: fixHtml(BOOK.howItWorks) }} /></div>
      <div className="book-prose mt-4" dangerouslySetInnerHTML={{ __html: fixHtml(BOOK.safety) }} />
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {BOOK.chapters.map((c) => (
          <Link key={c.slug} to={`/book/${c.slug}`} className="group">
            <Card className="h-full overflow-hidden transition-shadow group-hover:shadow-lg">
              {c.image && <img src={asset(c.image)} alt="" loading="lazy" className="aspect-[3/2] w-full object-cover" />}
              <CardHeader>
                <div className="flex items-center justify-between text-sm font-semibold text-primary">Chapter {c.n}{read.includes(c.n) && <CheckCircle2 className="size-5" aria-label="Finished" />}</div>
                <CardTitle>{c.title}</CardTitle>
                <CardDescription className="line-clamp-3">{c.summary}…</CardDescription>
              </CardHeader>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
