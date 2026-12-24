import { ArrowUpRight, BookOpen, Clock, Hash, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { BLOG_POSTS, type BlogBlock, type BlogPost } from '../data/blogData';

function renderBlock(block: BlogBlock, index: number) {
  switch (block.type) {
    case 'heading':
      return (
        <h3
          key={index}
          className="mt-8 border-b border-slate-800/80 pb-2 text-lg font-bold tracking-tight text-white sm:text-xl"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          {block.text}
        </h3>
      );

    case 'subheading':
      return (
        <h4
          key={index}
          className="mt-5 text-base font-semibold text-sky-300"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          {block.text}
        </h4>
      );

    case 'paragraph':
      return (
        <p key={index} className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-[15px]">
          {block.text}
        </p>
      );

    case 'quote':
      return (
        <blockquote
          key={index}
          className="my-5 rounded-r-lg border-l-2 border-amber-400 bg-amber-400/5 py-3 pl-4 pr-4 text-sm italic leading-relaxed text-amber-100 sm:pl-5 sm:text-[15px]"
        >
          {block.text}
        </blockquote>
      );

    case 'formula':
      return (
        <div
          key={index}
          className="my-4 overflow-x-auto rounded-xl border border-slate-800 bg-[#060911] p-4"
        >
          {block.label && (
            <div className="mb-2 font-mono text-[11px] uppercase tracking-wider text-sky-400">
              {block.label}
            </div>
          )}
          <pre className="font-mono text-xs leading-relaxed text-emerald-300 sm:text-[13px]">
            {block.lines.join('\n')}
          </pre>
        </div>
      );

    case 'list': {
      const ListTag = block.ordered ? 'ol' : 'ul';
      return (
        <ListTag
          key={index}
          className={`my-4 space-y-4 pl-5 sm:pl-6 ${
            block.ordered ? 'list-decimal marker:font-mono marker:text-sky-400' : 'list-disc marker:text-emerald-400'
          }`}
        >
          {block.items.map((item, i) => (
            <li key={i} className="pl-1.5 text-sm leading-relaxed text-slate-300">
              {item.title && (
                <span className="font-semibold text-white">{item.title}: </span>
              )}
              <span>{item.text}</span>
              {item.sublines && item.sublines.length > 0 && (
                <div className="mt-2.5 space-y-1.5 rounded-lg border border-slate-800/90 bg-[#080c14] px-3.5 py-2.5 font-mono text-xs text-slate-300">
                  {item.sublines.map((line, j) => (
                    <div key={j} className="leading-relaxed">
                      {line}
                    </div>
                  ))}
                </div>
              )}
            </li>
          ))}
        </ListTag>
      );
    }

    case 'callout': {
      const toneClasses =
        block.tone === 'amber'
          ? 'border-amber-400/30 bg-amber-400/5 text-amber-300'
          : block.tone === 'emerald'
            ? 'border-emerald-400/30 bg-emerald-400/5 text-emerald-300'
            : 'border-sky-400/30 bg-sky-400/5 text-sky-300';

      return (
        <div key={index} className={`my-5 rounded-xl border p-4 sm:p-5 ${toneClasses}`}>
          <div className="font-mono text-xs font-semibold uppercase tracking-wider">
            {block.title}
          </div>
          <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
            {block.items.map((item) => (
              <div
                key={item.label}
                className="rounded-lg border border-slate-800/90 bg-[#080c14]/90 p-3"
              >
                <div className="font-mono text-xs font-semibold text-white">
                  {item.label}
                </div>
                <p className="mt-1 text-xs leading-relaxed text-slate-300">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      );
    }

    case 'lineage':
      return (
        <div key={index} className="my-5 grid gap-2.5 sm:grid-cols-2">
          {block.items.map((item) => (
            <div
              key={item.model}
              className="flex items-center justify-between gap-3 rounded-lg border border-slate-800 bg-[#080c14] px-3.5 py-2.5"
            >
              <span className="font-mono text-xs font-semibold text-sky-300">
                {item.model}
              </span>
              <span className="text-right text-xs text-slate-300">
                {item.philosophy}
              </span>
            </div>
          ))}
        </div>
      );

    case 'image':
      return (
        <figure
          key={index}
          className="my-6 overflow-hidden rounded-xl border border-slate-800 bg-[#060911]"
        >
          <img
            src={block.src}
            alt={block.alt}
            loading="lazy"
            className="w-full object-cover"
          />
          <figcaption className="border-t border-slate-800/80 px-4 py-2.5 font-mono text-[11px] leading-relaxed text-slate-400">
            {block.caption}
          </figcaption>
        </figure>
      );
  }
}

function BlogReaderModal({
  post,
  onClose,
}: {
  post: BlogPost;
  onClose: () => void;
}) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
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
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <article
        className="relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-slate-800 bg-[#0b0f18] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-slate-800 bg-[#090d16]/95 px-5 py-3.5">
          <div className="flex items-center gap-2 font-mono text-xs text-slate-400">
            <BookOpen className="h-3.5 w-3.5 text-sky-400" />
            <span>{post.category}</span>
            <span>·</span>
            <span>{post.date}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md border border-slate-800 p-1.5 text-slate-400 transition-colors hover:border-slate-700 hover:text-white"
            aria-label="Close article"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="overflow-y-auto px-5 py-6 sm:px-8 sm:py-7">
          <div className="overflow-hidden rounded-xl border border-slate-800 bg-[#060911]">
            <img
              src={post.coverImage}
              alt={post.coverAlt}
              className="max-h-64 w-full object-cover"
            />
          </div>

          <header className="mt-6">
            <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-slate-400">
              <span className="inline-flex items-center gap-1 text-emerald-400">
                <Clock className="h-3.5 w-3.5" />
                {post.readTime}
              </span>
              <span>·</span>
              <span>By Dhruv Shaswat</span>
            </div>

            <h2
              className="mt-2.5 text-2xl font-bold tracking-tight text-white sm:text-3xl"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {post.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-400 sm:text-base">
              {post.subtitle}
            </p>
          </header>

          <div className="mt-6">
            {post.blocks.map((block, index) => renderBlock(block, index))}
          </div>

          <footer className="mt-8 border-t border-slate-800 pt-5">
            {post.source && (
              <p className="mb-4 text-sm text-slate-400">
                Original article:{' '}
                <a
                  href={post.source.url}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sky-300 hover:text-sky-200"
                >
                  {post.source.label}
                  <ArrowUpRight className="ml-1 inline h-3.5 w-3.5" />
                </a>
              </p>
            )}
            <div className="flex flex-wrap gap-1.5">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-1 rounded border border-slate-800 bg-[#080c14] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                >
                  <Hash className="h-3 w-3 text-sky-400" />
                  {tag}
                </span>
              ))}
            </div>
          </footer>
        </div>
      </article>
    </div>
  );
}

export function BlogsSection() {
  const [activePost, setActivePost] = useState<BlogPost | null>(null);

  return (
    <section
      id="blogs"
      className="border-b border-slate-800/80 bg-[#090d16] py-10 sm:py-12"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <h2
              className="text-2xl font-bold tracking-tight text-white sm:text-3xl"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Engineering Blogs
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              Deep-dive notes on foundational AI papers, architectures, and systems.
            </p>
          </div>
          <span className="font-mono text-xs text-slate-500">
            {BLOG_POSTS.length} {BLOG_POSTS.length === 1 ? 'article' : 'articles'}
          </span>
        </div>

        <div className="mt-6 grid gap-5">
          {BLOG_POSTS.map((post) => (
            <article
              key={post.slug}
              className="surface-card surface-card-hover overflow-hidden rounded-2xl"
            >
              <div className="grid lg:grid-cols-12">
                <div className="relative min-h-[210px] border-b border-slate-800 bg-[#060911] lg:col-span-5 lg:border-b-0 lg:border-r">
                  <img
                    src={post.coverImage}
                    alt={post.coverAlt}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute left-3 top-3 rounded-md border border-slate-700/80 bg-[#07090e]/90 px-2.5 py-1 font-mono text-[11px] text-sky-300 backdrop-blur-sm">
                    {post.category}
                  </span>
                </div>

                <div className="flex flex-col justify-between p-6 sm:p-7 lg:col-span-7">
                  <div>
                    <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-slate-400">
                      <span>{post.date}</span>
                      <span>·</span>
                      <span className="inline-flex items-center gap-1 text-emerald-400">
                        <Clock className="h-3.5 w-3.5" />
                        {post.readTime}
                      </span>
                    </div>

                    <h3
                      className="mt-2.5 text-xl font-bold tracking-tight text-white sm:text-2xl"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      {post.title}
                    </h3>

                    <p className="mt-1.5 text-sm font-medium text-sky-300/90">
                      {post.subtitle}
                    </p>

                    <p className="mt-3 text-sm leading-relaxed text-slate-300">
                      {post.excerpt}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {post.tags.slice(0, 6).map((tag) => (
                        <span
                          key={tag}
                          className="rounded border border-slate-800 bg-[#080c14] px-2 py-0.5 font-mono text-[11px] text-slate-300"
                        >
                          #{tag}
                        </span>
                      ))}
                      {post.tags.length > 6 && (
                        <span className="rounded border border-slate-800 bg-[#080c14] px-2 py-0.5 font-mono text-[11px] text-slate-400">
                          +{post.tags.length - 6} more
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="mt-5 flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setActivePost(post)}
                      className="inline-flex items-center gap-1.5 rounded-md bg-sky-400 px-4 py-2 font-mono text-xs font-semibold text-slate-950 transition-colors hover:bg-sky-300"
                    >
                      <BookOpen className="h-3.5 w-3.5" />
                      <span>Read Full Post</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {activePost && (
        <BlogReaderModal
          post={activePost}
          onClose={() => setActivePost(null)}
        />
      )}
    </section>
  );
}
