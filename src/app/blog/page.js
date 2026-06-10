import Image from "next/image";
import Link from "next/link";
import { blogPosts } from "../../data/content";

export const metadata = {
  title: "Blog",
  description: "SynovoLabsCare blog — medical billing insights and revenue cycle tips.",
};

export default function BlogPage() {
  return (
    <>
      <section className="page-hero page-hero--compact">
        <div className="container page-hero-text" style={{ maxWidth: 720, margin: "0 auto", textAlign: "center" }}>
          <span className="eyebrow">SynovoLabsCare Blog</span>
          <h1>Insights for smarter billing &amp; practice growth</h1>
          <p>Expert articles on revenue cycle management, compliance, and healthcare finance.</p>
        </div>
      </section>

      <section className="section">
        <div className="container blog-grid blog-grid--full">
          {blogPosts.map((post) => (
            <article key={post.slug} className="blog-card">
              <Link href={`/blog/${post.slug}`} className="blog-card-image">
                <Image src={post.image} alt="" width={400} height={240} />
                <span className="blog-category">{post.category}</span>
              </Link>
              <div className="blog-card-body">
                <time>{post.date} · {post.readTime} · {post.author}</time>
                <h2><Link href={`/blog/${post.slug}`}>{post.title}</Link></h2>
                <p>{post.excerpt}</p>
                <Link href={`/blog/${post.slug}`} className="blog-read-more">Read article →</Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
