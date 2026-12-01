import { Link } from 'react-router-dom';
import { BookOpen, Clock, ArrowRight } from 'lucide-react';
import { BLOG_POSTS } from '../../data/blogsData';

export default function BlogSection() {
  const featured = [
    BLOG_POSTS[0],
    BLOG_POSTS[2],
    BLOG_POSTS[10],
    BLOG_POSTS[13],
    BLOG_POSTS[18],
    BLOG_POSTS[24],
  ];

  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 bg-[#F5FAFF]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white text-[#087CC1] font-extrabold text-xs uppercase tracking-wider mb-3 shadow-sm">
              <BookOpen className="w-4 h-4" />
              <span>Parent Education Centre</span>
            </span>
            <h2 className="font-display font-black text-3xl sm:text-4xl text-[#123C78]">
              Helpful Guides for Parents in Nashik
            </h2>
          </div>

          <Link
            to="/blogs"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#087CC1] hover:bg-[#123C78] text-white font-display font-extrabold text-sm shadow-soft transition-all self-start sm:self-auto"
          >
            <span>Explore All 25 Articles</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((post) => (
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
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#123C78]/60 font-semibold mb-2">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{post.readingTime}</span>
                  </div>
                  <h3 className="font-display font-extrabold text-lg sm:text-xl text-[#123C78] group-hover:text-[#087CC1] transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#123C78]/75 line-clamp-3 leading-relaxed">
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
      </div>
    </section>
  );
}
