import { Link } from 'react-router-dom';
import { BookOpen, HeartHandshake, ClipboardCheck, HelpCircle, ArrowRight } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import Breadcrumbs from '../components/Breadcrumbs';
import ParentFirstSection from '../components/home/ParentFirstSection';
import FAQSection from '../components/FAQSection';
import { BLOG_POSTS } from '../data/blogsData';

export default function ParentResourcesPage() {
  const topGuides = BLOG_POSTS.slice(0, 6);

  return (
    <>
      <SEOHead
        title="Parent Resource Centre | Child Development Guides | PARC Nashik"
        description="Explore PARC's Parent Education Centre in Nashik—parent guidance, child development concerns, FAQs and 25 educational articles on hearing, speech, OT, sensory and learning."
        path="/parent-resources"
      />

      <section className="bg-gradient-to-b from-[#DFF4FF] to-[#F5FAFF] pt-10 pb-14 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <Breadcrumbs items={[{ label: 'Parent Resources' }]} />
          <div className="max-w-3xl space-y-4">
            <span className="inline-block px-4 py-1.5 rounded-full bg-white text-[#087CC1] font-extrabold text-xs uppercase tracking-wider shadow-sm">
              Parent Education Centre
            </span>
            <h1 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-[#123C78] leading-tight">
              Parent Resources &amp; Developmental Guides
            </h1>
            <p className="text-base sm:text-lg text-[#123C78]/85 leading-relaxed">
              Clear, reassuring information to help parents understand hearing, speech, language,
              motor skills, sensory processing and learning—without guesswork.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-10">
            <Link
              to="/parent-guidance"
              className="rounded-4xl p-6 bg-white border border-[#087CC1]/15 shadow-soft hover:-translate-y-1 transition-all"
            >
              <div className="w-12 h-12 rounded-2xl bg-[#FCE7F3] text-[#E91E8F] flex items-center justify-center mb-4">
                <HeartHandshake className="w-6 h-6" />
              </div>
              <h2 className="font-display font-black text-xl text-[#123C78] mb-1.5">
                Parent Guidance
              </h2>
              <p className="text-sm text-[#123C78]/75 mb-3">
                Practical ways to turn everyday home routines, play and reading into learning
                moments.
              </p>
              <span className="inline-flex items-center gap-1 text-xs font-extrabold text-[#087CC1]">
                <span>Explore Parent Guidance</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </Link>

            <Link
              to="/concerns-we-support"
              className="rounded-4xl p-6 bg-white border border-[#087CC1]/15 shadow-soft hover:-translate-y-1 transition-all"
            >
              <div className="w-12 h-12 rounded-2xl bg-[#FFF1E2] text-[#FF9638] flex items-center justify-center mb-4">
                <HelpCircle className="w-6 h-6" />
              </div>
              <h2 className="font-display font-black text-xl text-[#123C78] mb-1.5">
                Concerns We Support
              </h2>
              <p className="text-sm text-[#123C78]/75 mb-3">
                Explore 16 common hearing, communication, sensory, motor and learning concerns.
              </p>
              <span className="inline-flex items-center gap-1 text-xs font-extrabold text-[#087CC1]">
                <span>View Concerns</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </Link>

            <Link
              to="/child-development-assessment"
              className="rounded-4xl p-6 bg-white border border-[#087CC1]/15 shadow-soft hover:-translate-y-1 transition-all"
            >
              <div className="w-12 h-12 rounded-2xl bg-[#DFF4FF] text-[#087CC1] flex items-center justify-center mb-4">
                <ClipboardCheck className="w-6 h-6" />
              </div>
              <h2 className="font-display font-black text-xl text-[#123C78] mb-1.5">
                Child Development Assessment
              </h2>
              <p className="text-sm text-[#123C78]/75 mb-3">
                Understand the 11 developmental areas PARC evaluates before planning therapy.
              </p>
              <span className="inline-flex items-center gap-1 text-xs font-extrabold text-[#087CC1]">
                <span>Explore Assessment</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      <ParentFirstSection />

      {/* Featured Articles Strip */}
      <section className="py-14 px-4 sm:px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div className="flex items-center gap-3">
              <BookOpen className="w-6 h-6 text-[#087CC1]" />
              <h2 className="font-display font-black text-2xl sm:text-3xl text-[#123C78]">
                Parent Education Articles
              </h2>
            </div>
            <Link
              to="/blogs"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#087CC1] text-white font-display font-extrabold text-sm"
            >
              <span>View All 25 Articles</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {topGuides.map((post) => (
              <Link
                key={post.id}
                to={`/blogs/${post.slug}`}
                className="group p-5 rounded-3xl bg-[#F5FAFF] hover:bg-white border border-[#087CC1]/12 hover:shadow-soft transition-all"
              >
                <span
                  className="inline-block px-3 py-1 rounded-full text-white text-[11px] font-extrabold mb-2.5"
                  style={{ backgroundColor: post.accentColor }}
                >
                  {post.category}
                </span>
                <h3 className="font-display font-extrabold text-lg text-[#123C78] group-hover:text-[#087CC1]">
                  {post.title}
                </h3>
                <p className="mt-1.5 text-sm text-[#123C78]/75 line-clamp-2">{post.excerpt}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FAQSection />
    </>
  );
}
