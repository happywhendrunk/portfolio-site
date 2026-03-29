import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { supabase } from '@/lib/db'

interface Props {
  params: Promise<{ id: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  try {
    const { data: post, error } = await supabase
      .from('blogs')
      .select('*')
      .eq('id', id)
      .single();

    if (error || !post) return {}
    return {
      title: post.title,
      description: 'Blog post by Pratham Sapkota',
      openGraph: {
        title: post.title,
        description: 'Blog post by Pratham Sapkota',
        type: 'article',
        publishedTime: new Date(post.created_at).toISOString(),
      },
    }
  } catch {
    return {}
  }
}

export default async function BlogPost({ params }: Props) {
  const { id } = await params
  
  let post: Record<string, unknown> | null = null;
  try {
    const { data, error } = await supabase
      .from('blogs')
      .select('*')
      .eq('id', id)
      .single();
      
    if (data && !error) {
      post = data as Record<string, unknown>;
      // Increment views
      await supabase
        .from('blogs')
        .update({ views: ((post.views as number) || 0) + 1 })
        .eq('id', id);
    } else {
      console.error('Failed to fetch blog post:', error);
    }
  } catch (error) {
    console.error('Unexpected error fetching blog post:', error);
  }

  if (!post) notFound()

  return (
    <article className="max-w-2xl">
      <div className="mb-10">
        <Link
          href="/blog"
          className="font-ndot text-xs tracking-widest opacity-40 hover:opacity-100 hover:bg-paper hover:text-ink px-2 py-1 -ml-2"
        >
          ← BLOG
        </Link>
      </div>

      <header className="mb-10 border-b border-paper pb-8">
        <h1 className="font-ndot leading-tight tracking-wide mb-5"
          style={{ fontSize: 'clamp(1.2rem, 3vw, 2rem)' }}>
          {String(post.title)}
        </h1>
        <time
          className="text-xs font-mono opacity-40"
          dateTime={new Date(post.created_at as string).toISOString()}
        >
          {new Date(post.created_at as string).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
          })}
        </time>
        <div className="text-xs font-mono opacity-40 mt-2">
          {Number(post.views) || 0} Views
        </div>
      </header>

      <div className="prose-content">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>
          {String(post.content)}
        </ReactMarkdown>
      </div>

      <div className="mt-16 pt-8 border-t border-paper">
        <Link
          href="/blog"
          className="font-ndot text-xs tracking-widest px-4 py-2 border border-paper hover:bg-paper hover:text-ink inline-block"
        >
          ← ALL POSTS
        </Link>
      </div>
    </article>
  )
}
