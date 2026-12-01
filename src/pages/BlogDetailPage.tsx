import { useParams, Link } from 'react-router-dom';
import { Clock, ArrowLeft, ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import Breadcrumbs from '../components/Breadcrumbs';
import AppointmentForm from '../components/AppointmentForm';
import { BLOG_POSTS } from '../data/blogsData';

export default function BlogDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    return (
      <section className="py-20 px-4 text-center max-w-2xl mx-auto">
        <h1 className="font-display font-black text-3xl text-[#123C78]">Article Not Found</h1>
        <p className="mt-3 text-[#123C78]/80">
          The parent guide you requested could not be found. Browse all 25 guides below.
        </p>
        <Link
          to="/blogs"
          className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#087CC1] text-white font-bold"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Articles</span>
        </Link>
      </section>
    );
  }

  const related = BLOG_POSTS.filter(
    (p) => p.id !== post.id && p.category === post.category
  ).slice(0, 3);

  return (
    <>
      <SEOHead
        title={`${post.title} | PARC Parent Education Centre`}
        description={post.excerpt}
        path={`/blogs/${post.slug}`}
        type="article"
      />

      <article className="bg-white">
        {/* Header */}
        <div className="bg-gradient-to-b from-[#DFF4FF]/80 to-white pt-10 pb-10 px-4 sm:px-6">
          <div className="max-w-4xl mx-auto">
            <Breadcrumbs
              items={[{ label: 'Blogs', to: '/blogs' }, { label: post.title }]}
            />

            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span
                className="px-3.5 py-1 rounded-full text-white text-xs font-extrabold"
                style={{ backgroundColor: post.accentColor }}
              >
                {post.category}
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#123C78]/70">
                <Clock className="w-3.5 h-3.5" />
                <span>{post.readingTime}</span>
              </span>
            </div>

            <h1 className="font-display font-black text-3xl sm:text-4xl lg:text-[42px] text-[#123C78] leading-tight">
              {post.title}
            </h1>
            <p className="mt-4 text-lg text-[#123C78]/80 leading-relaxed">{post.excerpt}</p>

            <div className="mt-8 rounded-[2.2rem] overflow-hidden border-4 border-white shadow-soft-lg bg-white">
              <img
                src={post.image}
                alt={post.imageAlt}
                className="w-full max-h-[440px] object-cover"
              />
            </div>
          </div>
        </div>

        {/* Article Body */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-8">
          {post.sections.map((section) => (
            <section key={section.heading} className="space-y-3">
              <h2 className="font-display font-black text-2xl text-[#123C78]">
                {section.heading}
              </h2>
              {section.paragraphs.map((para) => (
                <p key={para} className="text-base sm:text-lg text-[#123C78]/85 leading-relaxed">
                  {para}
                </p>
              ))}
              {section.bullets && (
                <ul className="space-y-2.5 pt-2">
                  {section.bullets.map((b) => (
                    <li
                      key={b}
                      className="flex items-start gap-3 p-3.5 rounded-2xl bg-[#F5FAFF] border border-[#087CC1]/10"
                    >
                      <CheckCircle2
                        className="w-5 h-5 shrink-0 mt-0.5"
                        style={{ color: post.accentColor }}
                      />
                      <span className="text-sm sm:text-base font-medium text-[#123C78]">{b}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          {/* Parent Takeaway */}
          <div className="rounded-4xl p-6 sm:p-8 bg-gradient-to-r from-[#DFF4FF] to-[#FFF8DF]/70 border border-[#087CC1]/20">
            <div className="flex items-start gap-3">
              <Sparkles className="w-6 h-6 text-[#087CC1] shrink-0 mt-0.5" />
              <div>
                <h3 className="font-display font-black text-lg text-[#123C78]">
                  Key Takeaway for Parents
                </h3>
                <p className="mt-1 text-base text-[#123C78]/85 leading-relaxed">
                  {post.parentTakeaway}
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <Link
                    to={post.relatedServiceRoute}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#087CC1] text-white font-bold text-sm"
                  >
                    <span>Explore {post.relatedServiceName}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    to="/blogs"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#123C78] font-bold text-sm border border-[#087CC1]/20"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>All 25 Articles</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* Related Articles */}
      {related.length > 0 && (
        <section className="py-12 px-4 sm:px-6 bg-[#F5FAFF]">
          <div className="max-w-6xl mx-auto">
            <h2 className="font-display font-black text-2xl text-[#123C78] mb-6">
              Related Parent Guides
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {related.map((r) => (
                <Link
                  key={r.id}
                  to={`/blogs/${r.slug}`}
                  className="bg-white rounded-3xl p-5 border border-[#087CC1]/12 shadow-sm hover:shadow-soft transition-all"
                >
                  <span
                    className="inline-block px-3 py-1 rounded-full text-white text-[11px] font-extrabold mb-2"
                    style={{ backgroundColor: r.accentColor }}
                  >
                    {r.category}
                  </span>
                  <h3 className="font-display font-extrabold text-base text-[#123C78]">
                    {r.title}
                  </h3>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* WhatsApp Enquiry Form */}
      <section className="py-12 px-4 sm:px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <AppointmentForm heading="Have Questions About Your Child?" />
        </div>
      </section>
    </>
  );
}
