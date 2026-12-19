import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Download, ExternalLink } from "lucide-react";
import { LIBRARY } from "@/lib/content";
import { asset } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

function Markdown({ src }: { src: string }) {
  const [text, setText] = useState("Loading…");
  useEffect(() => { fetch(asset(src)).then((r) => r.text()).then((t) => setText(t.replace(/^---\n[\s\S]*?\n---\n/, ""))).catch(() => setText("Could not load this story.")); }, [src]);
  return <div className="book-prose rounded-2xl border bg-card p-6 md:p-10"><ReactMarkdown remarkPlugins={[remarkGfm]}>{text}</ReactMarkdown></div>;
}

export default function LibraryItemPage() {
  const { id } = useParams();
  const item = LIBRARY.items.find((i) => i.id === id);
  if (!item) return <div className="p-16 text-center"><Link to="/library" className="text-primary underline">Back to library</Link></div>;
  const url = item.src.startsWith("http") ? item.src : asset(item.src);
  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <Link to="/library" className="text-sm text-primary hover:underline">← Library</Link>
      <div className="mt-4 flex flex-wrap gap-2"><Badge className="capitalize">{item.category}</Badge>{item.tags.map((t) => <Badge key={t} className="bg-accent">{t}</Badge>)}</div>
      <h1 className="mt-2 text-4xl">{item.title}</h1>
      {item.author && <p className="text-muted-foreground">by {item.author}</p>}
      {item.description && <p className="mt-3 text-lg">{item.description}</p>}
      <div className="mt-6">
        {item.kind === "pdf" && <><iframe src={url} title={item.title} className="h-[75vh] w-full rounded-2xl border bg-card" /><Button asChild className="mt-4"><a href={url} download><Download /> Download PDF</a></Button></>}
        {item.kind === "markdown" && <Markdown src={item.src} />}
        {item.kind === "video" && <video src={url} controls preload="metadata" className="w-full rounded-2xl bg-black" />}
        {item.kind === "audio" && <audio src={url} controls className="w-full" />}
        {item.kind === "embed" && <div className="aspect-video overflow-hidden rounded-2xl border bg-black"><iframe src={url} title={item.title} allowFullScreen allow="accelerometer; encrypted-media; picture-in-picture" className="size-full" /></div>}
        {item.kind === "images" && <div className="space-y-4">{item.pages?.map((p, n) => <img key={p} src={asset(p)} alt={`${item.title} — page ${n + 1}`} loading="lazy" className="w-full rounded-2xl border shadow-sm" />)}</div>}
        {item.kind === "link" && <Button asChild size="lg"><a href={item.href} target="_blank" rel="noreferrer"><ExternalLink /> Open link</a></Button>}
        {item.kind === "file" && <Button asChild size="lg"><a href={url} download><Download /> Download {item.src.split(".").pop()?.toUpperCase()} {item.size ? `(${(item.size / 1e6).toFixed(1)} MB)` : ""}</a></Button>}
      </div>
    </div>
  );
}
