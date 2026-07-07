import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getPrevNext, TableOfContents, Pagination } from 'docs-kit';
import { readDoc, getAllSlugs, compileDoc, getToc } from 'docs-kit/server';
import { docsConfig } from '../../../../docs.config';

type Params = { slug?: string[] };

export function generateStaticParams(): Params[] {
  return [{ slug: [] }, ...getAllSlugs().map((slug) => ({ slug: slug.split('/') }))];
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const doc = readDoc(slug ?? []);
  if (!doc) return {};
  return { title: doc.frontmatter.title, description: doc.frontmatter.description };
}

export default async function DocPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const doc = readDoc(slug ?? []);
  if (!doc) notFound();

  const content = await compileDoc(doc.source);
  const toc = getToc(doc.source);
  const { prev, next } = getPrevNext(docsConfig, doc.slug);

  return (
    <div className="flex gap-10">
      <article className="prose min-w-0 flex-1 py-10">
        {content}
        <Pagination prev={prev} next={next} />
      </article>
      <TableOfContents toc={toc} />
    </div>
  );
}
