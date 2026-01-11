import React, { useState } from 'react';
import { FiCalendar, FiUser, FiTag, FiArrowRight, FiSearch } from 'react-icons/fi';

const BlogPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Articles' },
    { id: 'technology', name: 'Technology' },
    { id: 'design', name: 'Design' },
    { id: 'business', name: 'Business' },
    { id: 'marketing', name: 'Marketing' }
  ];

  const blogPosts = [
    {
      id: 1,
      title: 'The Future of Web Development in 2024',
      excerpt: 'Explore the latest trends and technologies shaping the future of web development.',
      author: 'Alex Johnson',
      date: 'Jan 15, 2024',
      readTime: '5 min read',
      category: 'technology',
      tags: ['Web Development', 'Trends', 'Technology'],
      image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800'
    },
    {
      id: 2,
      title: 'UX Design Principles for Better Conversion',
      excerpt: 'Learn how good UX design can significantly improve your conversion rates.',
      author: 'Sarah Miller',
      date: 'Jan 10, 2024',
      readTime: '4 min read',
      category: 'design',
      tags: ['UX Design', 'Conversion', 'UI'],
      image: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800'
    },
    {
      id: 3,
      title: 'Digital Marketing Strategies for Startups',
      excerpt: 'Effective digital marketing strategies that can help startups grow rapidly.',
      author: 'Emma Davis',
      date: 'Jan 5, 2024',
      readTime: '6 min read',
      category: 'marketing',
      tags: ['Marketing', 'Startups', 'Growth'],
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800'
    },
    {
      id: 4,
      title: 'Building Scalable Cloud Infrastructure',
      excerpt: 'Best practices for building scalable and reliable cloud infrastructure.',
      author: 'Mike Chen',
      date: 'Dec 28, 2023',
      readTime: '7 min read',
      category: 'technology',
      tags: ['Cloud', 'DevOps', 'Scalability'],
      image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800'
    },
    {
      id: 5,
      title: 'Mobile App Development Trends',
      excerpt: 'Latest trends in mobile app development and what to expect in the coming year.',
      author: 'Alex Johnson',
      date: 'Dec 20, 2023',
      readTime: '5 min read',
      category: 'technology',
      tags: ['Mobile', 'Apps', 'Development'],
      image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800'
    },
    {
      id: 6,
      title: 'Building a Strong Brand Identity',
      excerpt: 'Essential elements of building a memorable and effective brand identity.',
      author: 'Sarah Miller',
      date: 'Dec 15, 2023',
      readTime: '4 min read',
      category: 'design',
      tags: ['Branding', 'Identity', 'Design'],
      image: 'https://images.unsplash.com/photo-1545235617-9465d2a55698?w=800'
    }
  ];

  const filteredPosts = blogPosts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = activeCategory === 'all' || post.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Blog & Insights</h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
            Latest articles, insights, and thoughts from our team of experts.
          </p>
          
          {/* Search Bar */}
          <div className="max-w-md mx-auto relative">
            <FiSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search articles..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map(category => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-6 py-2 rounded-full transition-colors ${
                activeCategory === category.id
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Blog Posts */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPosts.map(post => (
            <article key={post.id} className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
              {/* Post Image */}
              <div className="h-48 bg-gradient-to-br from-blue-400 to-purple-500 relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-white text-2xl font-bold">
                    {post.title.split(' ')[0]}
                  </span>
                </div>
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-blue-600 text-white text-sm rounded-full">
                    {post.category.charAt(0).toUpperCase() + post.category.slice(1)}
                  </span>
                </div>
              </div>

              {/* Post Content */}
              <div className="p-6">
                <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 mb-4">
                  <div className="flex items-center mr-4">
                    <FiUser className="mr-1" />
                    {post.author}
                  </div>
                  <div className="flex items-center">
                    <FiCalendar className="mr-1" />
                    {post.date}
                  </div>
                </div>

                <h2 className="text-xl font-bold mb-3">{post.title}</h2>
                <p className="text-gray-600 dark:text-gray-400 mb-4">{post.excerpt}</p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {post.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="flex items-center px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded-full text-sm"
                    >
                      <FiTag className="mr-1" size={12} />
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Read More */}
                <div className="flex items-center justify-between">
                  <span className="text-gray-500 dark:text-gray-400 text-sm">{post.readTime}</span>
                  <button className="flex items-center text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300">
                    Read More
                    <FiArrowRight className="ml-2" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Newsletter */}
        <div className="mt-20 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-center text-white">
          <h2 className="text-2xl font-bold mb-4">Subscribe to Our Newsletter</h2>
          <p className="mb-6 text-blue-100">Get the latest articles and updates directly in your inbox.</p>
          <div className="max-w-md mx-auto flex gap-4">
            <input
              type="email"
              placeholder="Your email address"
              className="flex-1 px-4 py-3 rounded-lg text-gray-900"
            />
            <button className="px-6 py-3 bg-white text-blue-600 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogPage;