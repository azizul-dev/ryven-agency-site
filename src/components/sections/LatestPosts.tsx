import React from "react";
import Image from "next/image";
import Link from "next/link";

interface BlogPost {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  image: string;
}

const blogPostsData: BlogPost[] = [
  {
    id: 1,
    slug: "wildlife-could-be-amazing-see-why",
    title: "Wildlife could be amazing, see why.",
    excerpt: "qProin faucibus nec mauris a sodales, sed elementum mi tincidunt. Sed eget viverra egestas",
    date: "June 12, 2026",
    category: "Uncategorized",
    image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 2,
    slug: "quick-tips-for-an-effective-styled-wedding",
    title: "Quick tips for an effective styled wedding",
    excerpt: "qProin faucibus nec mauris a sodales, sed elementum mi tincidunt. Sed eget viverra egestas",
    date: "March 15, 2026",
    category: "Editorial",
    image: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 3,
    slug: "soul-artwork-from-landscape",
    title: "Soul Artwork from Landscape Photography",
    excerpt: "qProin faucibus nec mauris a sodales, sed elementum mi tincidunt. Sed eget viverra egestas",
    date: "Oct 23, 2025",
    category: "Editorial",
    image: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=800&q=80",
  },
];

export default function LatestPosts() {
  return (
    <section className="w-full bg-[#121212] py-16 px-4 md:px-8 lg:px-16 text-white overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-2.5 h-2.5 bg-white rounded-full inline-block" />
              <span className="text-xs uppercase tracking-[0.2em] text-gray-400 font-medium">
                LATEST NEWS
              </span>
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight uppercase leading-tight">
              LATEST AND <br />
              <span className="font-extrabold text-white">GREATEST POST</span>
            </h2>
          </div>
          <div>
            <Link
              href="/blog"
              className="inline-flex items-center gap-3 bg-[#1e1e1e] hover:bg-[#282828] text-white text-xs tracking-wider uppercase font-semibold py-3 px-6 rounded-full transition-all duration-300 border border-neutral-800"
            >
              <span className="text-gray-400 text-sm">&rsaquo;</span>
              <span>VIEW ALL NEWS</span>
            </Link>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogPostsData.map((post) => (
            <Link
              key={post.id}
              href={`/blog/${post.slug}`}
              className="group bg-[#181818]/60 border border-neutral-800/80 rounded-lg overflow-hidden flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="relative w-full aspect-[16/10] overflow-hidden bg-neutral-800">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="p-6 flex flex-col justify-between flex-grow">
                <div>
                  <p className="text-[11px] text-gray-400 mb-2 font-medium tracking-wide">
                    {post.date} &nbsp;_&nbsp;{" "}
                    <span className="text-gray-300">{post.category}</span>
                  </p>
                  <h3 className="text-white font-bold text-base mb-3 leading-snug group-hover:text-gray-300 transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-gray-400 text-xs leading-relaxed line-clamp-2">
                    {post.excerpt}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
        <div className="flex items-center justify-center gap-2 mt-12">
          <span className="w-6 h-1 bg-white rounded-full"></span>
          <span className="w-1.5 h-1.5 bg-neutral-600 rounded-full"></span>
          <span className="w-1.5 h-1.5 bg-neutral-600 rounded-full"></span>
        </div>

      </div>
    </section>
  );
}