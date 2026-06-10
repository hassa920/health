import Image from "next/image";
import Link from "next/link";
import Reveal from "./Reveal";
import { blogPosts } from "../data/content";

export default function BlogSection({ limit = 3 }) {
  const posts = blogPosts.slice(0, limit);

  return (
    <section className="section section-alt blog-section">
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">SynovoLabsCare Blog</span>
          <h2>Insights for smarter revenue cycle management</h2>
          <p>Expert perspectives on billing, compliance, and practice growth.</p>
        </Reveal>
        <div className="blog-grid">
          {posts.map((post, i) => (
            <Reveal key={post.slug} delay={i * 100}>
              <article className="blog-card glass-card">
                <Link href={`/blog/${post.slug}`} className="blog-card-image">
                  <Image src={post.image} alt="" width={400} height={240} />
                  <span className="blog-category">{post.category}</span>
                </Link>
                <div className="blog-card-body">
                  <time>{post.date} · {post.readTime}</time>
                  <h3><Link href={`/blog/${post.slug}`}>{post.title}</Link></h3>
                  <p>{post.excerpt}</p>
                  <Link href={`/blog/${post.slug}`} className="blog-read-more">Read article →</Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal className="section-cta">
          <Link href="/blog" className="btn-primary btn-shimmer">View All Articles</Link>
        </Reveal>
      </div>
    </section>
  );
}
