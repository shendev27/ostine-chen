import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DetailShell } from "@/components/ui/DetailShell";
import { site } from "@/content/site";
import { formatDate } from "@/lib/date";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return site.posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = site.posts.find((item) => item.slug === slug);

  if (!post) return { title: "Post not found" };

  return {
    title: post.title,
    description: post.summary,
    openGraph: {
      title: `${post.title} — ${site.name}`,
      description: post.summary,
      type: "article",
      publishedTime: post.date,
    },
  };
}

export default async function PostPage({ params }: PageProps) {
  const { slug } = await params;
  const index = site.posts.findIndex((item) => item.slug === slug);
  const post = site.posts[index];

  if (!post) notFound();

  const next = site.posts[(index + 1) % site.posts.length];

  return (
    <DetailShell
      kicker="Writing · field notes"
      title={post.title}
      summary={post.summary}
      meta={[
        { label: "Published", value: formatDate(post.date) },
        { label: "Reading time", value: `${post.readingTime} read` },
        { label: "Author", value: site.name },
        { label: "Status", value: "Draft, probably" },
      ]}
      backHref="/#writing"
      backLabel="All writing"
    >
      <div className="space-y-5 font-serif text-[1.08rem] leading-[1.8] text-ink/80">
        {(post.body ?? [post.summary]).map((paragraph) => (
          <p key={paragraph.slice(0, 32)}>{paragraph}</p>
        ))}
      </div>

      <div className="mt-9 flex items-center gap-4 border-t border-ink/15 pt-5">
        <span className="font-hand text-2xl text-ink/55">thanks for reading.</span>
        <span className="leader" />
        <span aria-hidden className="text-stamp/60">
          ✳
        </span>
      </div>

      <nav className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-dashed border-ink/20 pt-5 font-mono text-[0.55rem] uppercase tracking-[0.18em] text-ink/45">
        <Link href="/#writing" className="underline-offset-4 hover:text-stamp hover:underline">
          ← All writing
        </Link>
        <Link
          href={`/writing/${next.slug}`}
          className="underline-offset-4 hover:text-stamp hover:underline"
        >
          Next: {next.title} →
        </Link>
      </nav>
    </DetailShell>
  );
}
