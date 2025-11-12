import Head from 'next/head'
import Link from 'next/link'
import { useTranslation } from 'react-i18next'
import { Calendar, User, ArrowRight, Tag } from 'lucide-react'

export default function Blog() {
  const { t } = useTranslation()

  const blogPosts = [
    {
      id: 1,
      title: 'GST Compliance: What Small Businesses Need to Know in 2024',
      excerpt: 'Stay updated with the latest GST regulations and ensure your invoicing is compliant with Indian tax laws.',
      author: 'Rajesh Kumar',
      date: '2024-01-15',
      readTime: '5 min read',
      category: 'GST & Compliance',
      image: '/blog/gst-compliance.jpg',
      featured: true
    },
    {
      id: 2,
      title: 'WhatsApp Business API: Revolutionizing Customer Communication',
      excerpt: 'Learn how WhatsApp integration can improve your customer relationships and payment collection.',
      author: 'Priya Sharma',
      date: '2024-01-10',
      readTime: '4 min read',
      category: 'Technology',
      image: '/blog/whatsapp-business.jpg',
      featured: false
    },
    {
      id: 3,
      title: 'Digital Invoicing Trends for Indian SMEs',
      excerpt: 'Explore the latest trends in digital invoicing and how they benefit small and medium enterprises.',
      author: 'Amit Patel',
      date: '2024-01-05',
      readTime: '6 min read',
      category: 'Business Tips',
      image: '/blog/digital-invoicing.jpg',
      featured: false
    },
    {
      id: 4,
      title: 'Managing Cash Flow: Best Practices for Small Businesses',
      excerpt: 'Practical tips for maintaining healthy cash flow through better invoicing and payment practices.',
      author: 'Sneha Gupta',
      date: '2023-12-28',
      readTime: '7 min read',
      category: 'Finance',
      image: '/blog/cash-flow.jpg',
      featured: false
    },
    {
      id: 5,
      title: 'Inventory Management Made Simple',
      excerpt: 'How to use BillGenie\'s inventory features to keep track of your stock and avoid stockouts.',
      author: 'Vikram Singh',
      date: '2023-12-20',
      readTime: '5 min read',
      category: 'Product Management',
      image: '/blog/inventory-management.jpg',
      featured: false
    },
    {
      id: 6,
      title: 'Customer Relationship Management in the Digital Age',
      excerpt: 'Building stronger customer relationships through better communication and personalized service.',
      author: 'Meera Joshi',
      date: '2023-12-15',
      readTime: '6 min read',
      category: 'Customer Service',
      image: '/blog/crm-digital.jpg',
      featured: false
    }
  ]

  const categories = [
    'All Posts',
    'GST & Compliance',
    'Technology',
    'Business Tips',
    'Finance',
    'Product Management',
    'Customer Service'
  ]

  const featuredPost = blogPosts.find(post => post.featured)

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-white">
      <Head>
        <title>Blog - BillGenie Insights & Tips</title>
        <meta name="description" content="Read the latest articles on billing, GST compliance, business tips, and technology trends for Indian businesses." />
        <meta name="keywords" content="billing blog, GST tips, business advice, invoicing guide, small business blog" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      {/* Hero Section */}
      <section className="relative px-4 pt-16 pb-20 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <h1 className="text-4xl sm:text-6xl font-bold text-gray-900 mb-6">
              BillGenie
              <span className="block text-2xl sm:text-4xl text-primary-600 mt-2">
                Blog & Insights
              </span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Stay informed with the latest trends, tips, and insights for running a successful business in India.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Post */}
      {featuredPost && (
        <section className="py-12 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-8">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-primary-100 text-primary-800">
                Featured Article
              </span>
            </div>
            <div className="bg-gray-50 rounded-lg overflow-hidden shadow-sm">
              <div className="md:flex">
                <div className="md:w-1/2">
                  <div className="h-64 md:h-full bg-gray-200 flex items-center justify-center">
                    <span className="text-gray-500">Featured Image</span>
                  </div>
                </div>
                <div className="md:w-1/2 p-8">
                  <div className="flex items-center text-sm text-gray-500 mb-4">
                    <Calendar className="h-4 w-4 mr-1" />
                    {new Date(featuredPost.date).toLocaleDateString()}
                    <span className="mx-2">•</span>
                    <User className="h-4 w-4 mr-1" />
                    {featuredPost.author}
                    <span className="mx-2">•</span>
                    {featuredPost.readTime}
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">
                    {featuredPost.title}
                  </h2>
                  <p className="text-gray-600 mb-6">
                    {featuredPost.excerpt}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-primary-100 text-primary-800">
                      <Tag className="h-3 w-3 mr-1" />
                      {featuredPost.category}
                    </span>
                    <Link
                      href={`/blog/${featuredPost.id}`}
                      className="text-primary-600 hover:text-primary-700 font-semibold flex items-center"
                    >
                      Read More
                      <ArrowRight className="h-4 w-4 ml-1" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Categories */}
      <section className="py-8 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-4">
            {categories.map((category, index) => (
              <button
                key={index}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
                  index === 0
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.filter(post => !post.featured).map((post) => (
              <article key={post.id} className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow duration-200">
                <div className="h-48 bg-gray-200 flex items-center justify-center">
                  <span className="text-gray-500">Blog Image</span>
                </div>
                <div className="p-6">
                  <div className="flex items-center text-sm text-gray-500 mb-3">
                    <Calendar className="h-4 w-4 mr-1" />
                    {new Date(post.date).toLocaleDateString()}
                    <span className="mx-2">•</span>
                    {post.readTime}
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3 line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-gray-600 mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center text-sm text-gray-500">
                      <User className="h-4 w-4 mr-1" />
                      {post.author}
                    </div>
                    <Link
                      href={`/blog/${post.id}`}
                      className="text-primary-600 hover:text-primary-700 font-semibold text-sm flex items-center"
                    >
                      Read More
                      <ArrowRight className="h-4 w-4 ml-1" />
                    </Link>
                  </div>
                  <div className="mt-4">
                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-primary-100 text-primary-800">
                      {post.category}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-20 bg-primary-600">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white mb-4">
            Stay Updated
          </h2>
          <p className="text-xl text-primary-100 mb-8">
            Subscribe to our newsletter for the latest business tips and BillGenie updates.
          </p>
          <div className="max-w-md mx-auto flex gap-4">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg border-0 focus:ring-2 focus:ring-white focus:ring-opacity-50"
            />
            <button className="bg-white text-primary-600 px-6 py-3 rounded-lg hover:bg-gray-50 transition-colors duration-200 font-semibold">
              Subscribe
            </button>
          </div>
        </div>
      </section>

      {/* Load More */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <button className="btn-secondary">
            Load More Articles
          </button>
        </div>
      </section>
    </div>
  )
}
