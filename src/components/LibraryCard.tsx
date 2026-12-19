import { Link } from "react-router-dom";
import { BookOpen, FileText, Feather, Image as Img, Link2, Music, Play, File } from "lucide-react";
import type { LibItem } from "@/lib/content";
import { asset } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const icons = { pdf: FileText, markdown: Feather, video: Play, audio: Music, images: Img, embed: Play, link: Link2, file: File } as const;
const catIcon: Record<string, typeof BookOpen> = { books: BookOpen };

export function LibraryCard({ item }: { item: LibItem }) {
  const Icon = catIcon[item.category] ?? icons[item.kind];
  const cover = item.cover ? (item.cover.startsWith("http") ? item.cover : asset(item.cover)) : null;
  return (
    <Link to={`/library/${item.id}`} className="group">
      <Card className="h-full overflow-hidden transition-shadow group-hover:shadow-lg">
        {cover ? <img src={cover} alt="" loading="lazy" className="aspect-[3/2] w-full object-cover" /> : <div className="grid aspect-[3/2] place-items-center bg-accent/60 text-primary"><Icon className="size-12" /></div>}
        <CardHeader>
          <div className="flex flex-wrap items-center gap-2"><Badge className="capitalize">{item.category}</Badge>{item.tags.slice(0, 2).map((t) => <Badge key={t} className="bg-accent">{t}</Badge>)}</div>
          <CardTitle>{item.title}</CardTitle>
          {item.author && <p className="text-sm text-muted-foreground">{item.author}</p>}
          {item.description && <CardDescription className="line-clamp-2">{item.description}</CardDescription>}
        </CardHeader>
      </Card>
    </Link>
  );
}
