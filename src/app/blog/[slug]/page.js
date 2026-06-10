import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { blogArticles } from "../../../data/content";

export async function generateStaticParams() {
  return Object.keys(blogArticles).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = blogArticles[slug];
  if (!post) return {};
  return { title: post.title, description: post.excerpt };
}

export default async function BlogArticlePage({ params }) {
  const { slug } = await params;
  const post = blogArticles[slug];
  if (!post) notFound();

  return (
    <article className="blog-article">
      <header className="blog-article-header">
        <div className="container blog-article-header-inner">
          <Link href="/blog" className="blog-back">← Back to Blog</Link>
          <span className="blog-category">{post.category}</span>
          <h1>{post.title}</h1>
          <p className="blog-meta">{post.date} · {post.readTime} · By {post.author}</p>
        </div>
        <div className="container">
          <Image src={post.image} alt="" width={900} height={480} className="blog-article-image rounded-img" />
        </div>
      </header>
      <div className="container blog-article-body">
        {post.body.map((para, i) => <p key={i}>{para}</p>)}
        <div className="blog-article-cta">
          <h3>Ready to improve your revenue cycle?</h3>
          <p>SynovoLabsCare offers a free audit with no obligation.</p>
          <Link href="/contact" className="btn-primary">Contact SynovoLabsCare</Link>
        </div>
      </div>
    </article>
  );
}
