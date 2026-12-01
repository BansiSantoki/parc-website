import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Search, Clock, ArrowRight, BookOpen } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import Breadcrumbs from '../components/Breadcrumbs';
import { BLOG_POSTS, BlogPost } from '../data/blogsData';
import LeadGenerationBanner from '../components/LeadGenerationBanner';

const CATEGORIES: ('All' | BlogPost['category'])[] = [
  'All',
  'Speech & Language',
  'Pediatric Audiology',
  'Occupational Therapy',
  'Sensory Integration',
  'Special Education',
  'Parent Guidance',
];

export default function BlogListingPage() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | BlogPost['category']>('All');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BLOG_POSTS.filter((post) => {
      const catMatch = selectedCategory === 'All' || post.category === selectedCategory;
      const textMatch =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [selectedCategory, query]);

  return (
    <>
      <SEOHead
        title="Parent Education Blogs & Guides | Child Development Nashik | PARC"
        description="Read 25 parent-friendly guides on speech delay, child hearing tests (OAE & BERA), occupational therapy, sensory integration, special education and early intervention in Nashik."
        path="/blogs"
      />

      <section className="bg-gradient-to-b from-[#DFF4FF] to-[#F5FAFF] pt-10 pb-12 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <Breadcrumbs items={[{ label: 'Blogs' }]} />
          <div className="max-w-3xl space-y-4">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white text-[#087CC1] font-extrabold text-xs uppercase tracking-wider shadow-sm">
              <BookOpen className="w-4 h-4" />
              <span>PARC Parent Education Centre</span>
            </span>
            <h1 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-[#123C78] leading-tight">
              Parent Guides &amp; Child Development Articles
            </h1>
            <p className="text-base sm:text-lg text-[#123C78]/85">
              25 helpful, parent-friendly articles covering pediatric hearing care, speech &amp;
              language development, occupational therapy, sensory processing, special education and
              home strategies.
            </p>
          </div>

          {/* Search & Category Filters */}
          <div className="mt-8 space-y-4">
            <div className="relative max-w-md">
              <Search className="w-5 h-5 text-[#087CC1] absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search articles (e.g., speech delay, BERA, sensory)..."
                aria-label="Search parent education articles"
                className="w-full pl-12 pr-4 py-3.5 rounded-full bg-white border border-[#087CC1]/20 text-sm text-[#123C78] focus:outline-none focus:ring-2 focus:ring-[#087CC1]/30 shadow-sm"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all border ${
                      active
                        ? 'bg-[#087CC1] text-white border-[#087CC1] shadow-sm'
                        : 'bg-white text-[#123C78] border-[#087CC1]/15 hover:bg-[#DFF4FF]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 px-4 sm:px-6 bg-[#F5FAFF]">
        <div className="max-w-7xl mx-auto">
          {filtered.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-4xl border border-[#087CC1]/15">
              <p className="font-display font-bold text-lg text-[#123C78]">
                No matching articles found.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setSelectedCategory('All');
                }}
                className="mt-4 px-5 py-2.5 rounded-full bg-[#087CC1] text-white font-bold text-sm"
              >
                Show All 25 Articles
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((post) => (
                <article
                  key={post.id}
                  className="group bg-white rounded-4xl overflow-hidden border border-[#087CC1]/12 shadow-soft hover:shadow-soft-lg transition-all duration-300 flex flex-col"
                >
                  <div className="relative h-52 overflow-hidden">
                    <img
                      src={post.image}
                      alt={post.imageAlt}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span
                      className="absolute top-3 left-3 px-3 py-1 rounded-full text-white text-xs font-extrabold shadow-sm"
                      style={{ backgroundColor: post.accentColor }}
                    >
                      {post.category}
                    </span>
                    <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-full bg-white/90 text-[#123C78] text-[11px] font-extrabold">
                      #{String(post.id).padStart(2, '0')}
                    </span>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                      <div className="flex items-center gap-2 text-xs text-[#123C78]/60 font-semibold mb-2">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{post.readingTime}</span>
                      </div>
                      <h2 className="font-display font-extrabold text-lg sm:text-xl text-[#123C78] group-hover:text-[#087CC1] transition-colors">
                        {post.title}
                      </h2>
                      <p className="mt-2 text-sm text-[#123C78]/75 leading-relaxed">
                        {post.excerpt}
                      </p>
                    </div>

                    <Link
                      to={`/blogs/${post.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-extrabold text-[#087CC1] hover:text-[#123C78]"
                    >
                      <span>Read More</span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <LeadGenerationBanner />
    </>
  );
}
