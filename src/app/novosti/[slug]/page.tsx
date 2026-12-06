import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarDays, MapPin } from "lucide-react";
import { POSTS } from "@/data/site";
import { assetPath } from "@/lib/assets";

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export default async function PostDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = POSTS.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:py-16">
      <div className="text-xs text-muted">
        <Link href="/" className="hover:text-gold">
          Главная
        </Link>
        <span className="mx-2 text-gold/60">/</span>
        <Link href="/novosti" className="hover:text-gold">
          Новости и события
        </Link>
        <span className="mx-2 text-gold/60">/</span>
        <span className="text-graphite">{post.kindLabel}</span>
      </div>

      <article className="mt-8 rounded-sm border border-gold/25 bg-pure p-6 sm:p-10">
        <div className="flex flex-wrap items-center gap-3 text-xs">
          <span className="rounded-sm bg-ivory px-2.5 py-1 font-medium text-gold">
            {post.kindLabel}
          </span>
          <span className="text-muted">{post.date}</span>
        </div>

        <h1 className="mt-4 font-serif text-4xl font-medium leading-tight text-graphite sm:text-5xl">
          {post.title}
        </h1>

        {post.eventDate && (
          <div className="mt-6 flex flex-wrap gap-6 rounded-sm border border-gold/20 bg-ivory p-4 text-sm text-graphite">
            <div className="flex items-center gap-2">
              <CalendarDays className="h-4 w-4 text-gold" />
              <span>{post.eventDate}</span>
            </div>
            {post.location && (
              <div className="flex items-center gap-2 text-muted">
                <MapPin className="h-4 w-4 text-gold" />
                <span>{post.location}</span>
              </div>
            )}
          </div>
        )}

        <div className="mt-8 overflow-hidden rounded-sm border border-gold/20 bg-limestone">
          <img src={assetPath(post.image)} alt={post.title} className="max-h-[440px] w-full object-cover" />
        </div>

        <div className="mt-8 space-y-5 text-base leading-relaxed text-graphite/90">
          {post.content.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>

        <div className="mt-10 border-t border-gold/20 pt-6">
          <Link
            href="/novosti"
            className="inline-flex items-center gap-2 text-sm text-gold hover:underline"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Ко всем новостям и событиям</span>
          </Link>
        </div>
      </article>
    </div>
  );
}
