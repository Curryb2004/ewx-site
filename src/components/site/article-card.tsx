import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { InsightArticle } from "@/lib/content";

export function ArticleCard({ article }: { article: InsightArticle }) {
  const date = new Date(article.date).toLocaleDateString("en-IN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <Link
      href={`/insights#${article.slug}`}
      className="focus-visible:ring-brand group border-border flex flex-col justify-between gap-8 border-t py-8 first:border-t-0 first:pt-0 md:flex-row md:items-start focus-visible:ring-2 focus-visible:outline-none md:py-10"
    >
      <div className="flex items-center gap-4 md:w-48 md:shrink-0">
        <p className="text-brand text-xs font-medium tracking-[0.1em] uppercase">{article.category}</p>
      </div>
      <div className="flex-1">
        <h3 className="font-display group-hover:text-brand text-xl leading-snug tracking-tight transition-colors md:text-2xl">
          {article.title}
        </h3>
        <p className="text-muted-foreground mt-3 max-w-2xl text-sm leading-relaxed md:text-base">
          {article.dek}
        </p>
        <div className="text-muted-foreground mt-4 flex items-center gap-3 text-xs">
          <time dateTime={article.date}>{date}</time>
          <span aria-hidden>·</span>
          <span>{article.readTime} read</span>
        </div>
      </div>
      <ArrowUpRight
        aria-hidden
        className="text-muted-foreground group-hover:text-foreground mt-1 h-5 w-5 shrink-0 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 md:mt-2"
      />
    </Link>
  );
}
