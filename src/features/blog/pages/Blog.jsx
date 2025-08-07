import { useSelector, useDispatch } from 'react-redux';
import { selectCategory } from '../blogSlice';
import { Link } from 'react-router-dom';
import { BookOpen, Clock, User, Search } from 'lucide-react';
import { useState } from 'react';

const Blog = () => {
  const dispatch = useDispatch();
  const { posts, categories, selectedCategory } = useSelector((state) => state.blog);
  const [searchTerm, setSearchTerm] = useState('');

  const handleCategorySelect = (category) => {
    dispatch(selectCategory(category === selectedCategory ? null : category));
  };

  const filteredPosts = posts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = !selectedCategory || post.tags.includes(selectedCategory);
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <div className="bg-black text-white p-4 rounded-full">
              <BookOpen size={32} />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-black mb-4">
            Blog Sức khỏe
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Chia sẻ kiến thức, kinh nghiệm và tips về sức khỏe, dinh dưỡng và tập luyện
          </p>
        </div>

        {/* Search and Filter */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          {/* Search Bar */}
          <div className="relative mb-6">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent"
              placeholder="Tìm kiếm bài viết..."
            />
          </div>

          {/* Category Filter */}
          <div>
            <h3 className="text-lg font-semibold text-black mb-3">Danh mục</h3>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => handleCategorySelect(category)}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    selectedCategory === category
                      ? 'bg-black text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Blog Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPosts.map((post) => (
            <Link
              key={post.id}
              to={`/blog/${post.id}`}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow group"
            >
              {/* Featured Image */}
              <div className="h-48 bg-gray-200 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-black to-gray-800 opacity-20 group-hover:opacity-30 transition-opacity"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <BookOpen size={48} className="text-gray-400" />
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center space-x-4 text-sm text-gray-500 mb-3">
                  <div className="flex items-center space-x-1">
                    <User size={16} />
                    <span>{post.author}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Clock size={16} />
                    <span>{post.readTime} phút đọc</span>
                  </div>
                </div>

                <h2 className="text-xl font-bold text-black mb-3 group-hover:text-gray-700 transition-colors">
                  {post.title}
                </h2>

                <p className="text-gray-600 mb-4 line-clamp-3">
                  {post.excerpt}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1 mb-4">
                  {post.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Date */}
                <div className="text-sm text-gray-500">
                  {new Date(post.publishedAt).toLocaleDateString('vi-VN', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric'
                  })}
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* No Results */}
        {filteredPosts.length === 0 && (
          <div className="text-center py-12">
            <div className="bg-gray-100 rounded-full p-6 w-24 h-24 flex items-center justify-center mx-auto mb-4">
              <Search size={32} className="text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-black mb-2">
              Không tìm thấy bài viết
            </h3>
            <p className="text-gray-600">
              Thử thay đổi từ khóa tìm kiếm hoặc bỏ bộ lọc danh mục
            </p>
          </div>
        )}

        {/* Featured Section */}
        {!searchTerm && !selectedCategory && (
          <div className="mt-16 bg-black text-white rounded-xl p-8">
            <div className="text-center">
              <h2 className="text-3xl font-bold mb-4">
                Cần tư vấn cá nhân hóa?
              </h2>
              <p className="text-xl text-gray-300 mb-6 max-w-2xl mx-auto">
                Liên hệ với chuyên gia dinh dưỡng để được tư vấn kế hoạch phù hợp với bạn
              </p>
              <Link
                to="/calculator"
                className="bg-white text-black px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors inline-flex items-center space-x-2"
              >
                <span>Bắt đầu tính toán</span>
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Blog;
