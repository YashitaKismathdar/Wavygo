import { useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Clock, ChevronRight } from "lucide-react";
import {
  BLOG_POSTS,
  CATEGORY_COLORS,
  CATEGORY_TEXT_COLORS,
} from "../../data";

export function BlogPage() {
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-[#f7faf8]" style={{ fontFamily: "'Inter', sans-serif" }}>
      {/* Keyframes for card entrance animation */}
      <style>{`
        @keyframes blogCardIn {
          from {
            opacity: 0;
            transform: translateY(32px) scale(0.97);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
      `}</style>

      {/* Navigation */}
      <div className="max-w-7xl mx-auto px-6 py-6 border-b border-gray-200">
        <Link
          to="/"
          className="inline-flex items-center gap-1 text-primary hover:gap-2 transition-all"
        >
          <ChevronRight size={16} className="rotate-180" />
          Back to Home
        </Link>
      </div>

      {/* Page Header */}
      <div className="max-w-7xl mx-auto px-6 pt-12 pb-8">
        <h1
          className="text-[#111827] mb-3"
          style={{
            fontFamily: "'Outfit', sans-serif",
            fontWeight: 800,
            fontSize: "clamp(2rem, 4vw, 3rem)",
          }}
        >
          All Rider Stories
        </h1>
        <p
          className="text-gray-500 max-w-2xl"
          style={{ fontSize: "1.05rem" }}
        >
          Explore all our travel guides, route journals, and riding stories from
          real people who've been there.
        </p>
      </div>

      {/* Full Blog Grid */}
      <div className="max-w-7xl mx-auto px-6 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {BLOG_POSTS.map((post, index) => (
            <div
              key={post.id}
              onClick={() => navigate(`/blog/${post.id}`)}
              className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer flex flex-col h-full"
              style={{
                opacity: 0,
                animation: `blogCardIn 0.6s cubic-bezier(0.22, 1, 0.36, 1) forwards`,
                animationDelay: `${index * 120}ms`,
              }}
            >
              {/* Image */}
              <div className="w-full aspect-video overflow-hidden">
                <img
                  src={post.img}
                  alt={post.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col flex-1">
                <span
                  className="text-xs px-3 py-1 rounded-full w-fit mb-4"
                  style={{
                    background: CATEGORY_COLORS[post.category],
                    color: CATEGORY_TEXT_COLORS[post.category],
                    fontFamily: "'Inter', sans-serif",
                    fontWeight: 600,
                  }}
                >
                  {post.category}
                </span>

                <h3
                  className="text-[#111827] mb-3"
                  style={{
                    fontFamily: "'Outfit', sans-serif",
                    fontWeight: 800,
                    fontSize: "1.25rem",
                  }}
                >
                  {post.title}
                </h3>

                <p
                  className="text-gray-500 leading-relaxed mb-5 line-clamp-3"
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "0.95rem",
                  }}
                >
                  {post.excerpt}
                </p>

                <div
                  className="flex items-center gap-2 text-gray-400 text-sm mt-auto"
                  style={{
                    fontFamily: "'Inter', sans-serif",
                  }}
                >
                  <Clock size={14} />
                  {post.readTime}
                  <span>•</span>
                  {post.author}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
