import { ArrowUpRight, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { BLOG_POSTS, type BlogBlock, type BlogPost } from '../data/blogData';
import { SectionHeader } from './SectionHeader';

function renderBlock(block: BlogBlock, index: number) {
  switch (block.type) {
    case 'heading':
      return (
        <h3 key={index} className="mt-12 text-2xl font-medium leading-8 tracking-[-0.01em] text-fg">
          {block.text}
        </h3>
      );

    case 'subheading':
      return (
        <h4 key={index} className="mt-8 text-lg font-medium leading-7 text-fg">
          {block.text}
        </h4>
      );

    case 'paragraph':
      return (
        <p key={index} className="mt-4 text-base leading-7 text-fg2">
          {block.text}
        </p>
      );

    case 'quote':
      return (
        <blockquote
          key={index}
          className="my-8 border-l-2 border-accent pl-5 text-xl leading-8 text-fg"
        >
          {block.text}
        </blockquote>
      );

    case 'formula':
      return (
        <div key={index} className="my-6 overflow-x-auto rounded-xl border border-line bg-deep p-4">
          {block.label && <div className="meta mb-2">{block.label}</div>}
          <pre className="font-mono text-[13px] leading-6 text-fg">{block.lines.join('\n')}</pre>
        </div>
      );

    case 'list': {
      const ListTag = block.ordered ? 'ol' : 'ul';
      return (
        <ListTag
          key={index}
          className={`my-4 space-y-4 pl-6 marker:text-fg3 ${
            block.ordered ? 'list-decimal marker:font-mono' : 'list-disc'
          }`}
        >
          {block.items.map((item, i) => (
            <li key={i} className="pl-1 text-base leading-7 text-fg2">
              {item.title && <span className="font-medium text-fg">{item.title}: </span>}
              <span>{item.text}</span>
              {item.sublines && item.sublines.length > 0 && (
                <div className="mt-3 space-y-1 rounded-lg border border-line bg-deep px-4 py-3 font-mono text-[13px] leading-6 text-fg2">
                  {item.sublines.map((line, j) => (
                    <div key={j}>{line}</div>
                  ))}
                </div>
              )}
            </li>
          ))}
        </ListTag>
      );
    }

    case 'callout':
      return (
        <div key={index} className="my-8 rounded-xl border border-line bg-deep p-5">
          <div className="text-sm font-medium leading-5 text-fg">{block.title}</div>
          <dl className="mt-4 grid gap-x-6 gap-y-4 sm:grid-cols-2">
            {block.items.map((item) => (
              <div key={item.label}>
                <dt className="font-mono text-[13px] leading-5 text-accent">{item.label}</dt>
                <dd className="mt-1 text-sm leading-[22px] text-fg2">{item.detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      );

    case 'lineage':
      return (
        <dl key={index} className="my-6 border-t border-line">
          {block.items.map((item) => (
            <div
              key={item.model}
              className="flex items-baseline justify-between gap-4 border-b border-line py-3"
            >
              <dt className="font-mono text-[13px] leading-5 text-fg">{item.model}</dt>
              <dd className="text-right text-sm leading-5 text-fg2">{item.philosophy}</dd>
            </div>
          ))}
        </dl>
      );

    case 'image':
      return (
        <figure key={index} className="my-8 overflow-hidden rounded-xl border border-line bg-deep">
          <img src={block.src} alt={block.alt} loading="lazy" className="w-full object-cover" />
          <figcaption className="border-t border-line px-4 py-3 text-[13px] leading-5 text-fg3">
            {block.caption}
          </figcaption>
        </figure>
      );
  }
}

function BlogReaderModal({ post, onClose }: { post: BlogPost; onClose: () => void }) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-deep/90 sm:p-6"
      onClick={onClose}
    >
      <article
        role="dialog"
        aria-modal="true"
        aria-label={post.title}
        className="relative flex h-full w-full max-w-3xl animate-rise flex-col overflow-hidden border-line bg-card sm:h-auto sm:max-h-[90vh] sm:rounded-2xl sm:border"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex h-14 shrink-0 items-center justify-between border-b border-line px-5 sm:px-8">
          <p className="meta truncate">
            {post.category} · {post.date} · {post.readTime}
          </p>
          <button
            type="button"
            onClick={onClose}
            className="-mr-2 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-fg2 transition-colors duration-150 ease-out hover:bg-raised hover:text-fg"
            aria-label="Close article"
          >
            <X className="h-4 w-4" strokeWidth={1.5} />
          </button>
        </div>

        <div className="overflow-y-auto px-5 py-8 sm:px-8">
          <header>
            <h2 className="text-[28px] font-medium leading-[1.15] tracking-[-0.01em] text-fg sm:text-4xl sm:tracking-[-0.02em]">
              {post.title}
            </h2>
            <p className="mt-4 text-lg leading-7 text-fg2">{post.subtitle}</p>
            <p className="meta mt-4">By Dhruv Shaswat</p>
          </header>

          <div className="mt-8 overflow-hidden rounded-xl border border-line bg-deep">
            <img src={post.coverImage} alt={post.coverAlt} className="max-h-72 w-full object-cover" />
          </div>

          <div className="mt-8">{post.blocks.map((block, index) => renderBlock(block, index))}</div>

          <footer className="mt-12 border-t border-line pt-6">
            {post.source && (
              <p className="mb-4 text-sm leading-[22px] text-fg2">
                Original article:{' '}
                <a href={post.source.url} target="_blank" rel="noreferrer" className="link inline">
                  {post.source.label}
                  <ArrowUpRight className="ml-1 inline h-4 w-4 text-fg2" strokeWidth={1.5} />
                </a>
              </p>
            )}
            <p className="meta leading-5">{post.tags.map((tag) => `#${tag}`).join('  ')}</p>
          </footer>
        </div>
      </article>
    </div>
  );
}

export function BlogsSection() {
  const [activePost, setActivePost] = useState<BlogPost | null>(null);

  return (
    <section id="blogs" className="border-b border-line bg-deep/60 py-16 sm:py-24">
      <div className="shell">
        <SectionHeader
          title="Engineering blog"
          lede="Notes on foundational AI papers, architectures and systems."
          aside={
            <span className="meta">
              {BLOG_POSTS.length} {BLOG_POSTS.length === 1 ? 'article' : 'articles'}
            </span>
          }
        />

        <div className="mt-10 border-t border-line">
          {BLOG_POSTS.map((post) => (
            <article key={post.slug} className="border-b border-line">
              <button
                type="button"
                onClick={() => setActivePost(post)}
                className="group grid w-full gap-x-8 gap-y-6 py-8 text-left lg:grid-cols-12 lg:items-center"
              >
                <span className="block overflow-hidden rounded-xl border border-line bg-card lg:col-span-5">
                  <img
                    src={post.coverImage}
                    alt={post.coverAlt}
                    loading="lazy"
                    className="aspect-[16/9] w-full object-cover"
                  />
                </span>

                <span className="block lg:col-span-7">
                  <span className="meta block">
                    {post.category} · {post.date} · {post.readTime}
                  </span>
                  <span className="mt-3 block text-2xl font-medium leading-8 tracking-[-0.01em] text-fg sm:text-[28px] sm:leading-9">
                    {post.title}
                  </span>
                  <span className="mt-3 block text-[15px] leading-6 text-fg2">{post.excerpt}</span>
                  <span className="mt-6 inline-flex items-center gap-1 text-sm leading-5 text-fg underline decoration-line2 underline-offset-4 transition-colors duration-150 ease-out group-hover:decoration-accent">
                    Read the post
                    <ArrowUpRight className="h-4 w-4 text-fg2" strokeWidth={1.5} />
                  </span>
                </span>
              </button>
            </article>
          ))}
        </div>
      </div>

      {activePost && <BlogReaderModal post={activePost} onClose={() => setActivePost(null)} />}
    </section>
  );
}
