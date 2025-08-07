import { Link } from 'react-router-dom';
import { Calculator, Utensils, Dumbbell, BookOpen, ArrowRight, Target, Users, Award } from 'lucide-react';

const HomePage = () => {
  const features = [
    {
      icon: Calculator,
      title: 'Tính toán Calo chính xác',
      description: 'Sử dụng công thức khoa học để tính BMR, TDEE và lượng calo cần thiết.',
      link: '/calculator',
    },
    {
      icon: Utensils,
      title: 'Chế độ ăn cá nhân hóa',
      description: 'Kế hoạch dinh dưỡng phù hợp với mục tiêu và sở thích của bạn.',
      link: '/diet-plans',
    },
    {
      icon: Dumbbell,
      title: 'Kế hoạch tập luyện',
      description: 'Bài tập hiệu quả cho từng level, có thể thực hiện tại nhà hoặc gym.',
      link: '/exercise-plans',
    },
    {
      icon: BookOpen,
      title: 'Blog kiến thức',
      description: 'Chia sẻ kinh nghiệm, tips và kiến thức về sức khỏe từ chuyên gia.',
      link: '/blog',
    },
  ];

  const stats = [
    { icon: Users, value: '10,000+', label: 'Người dùng tin tưởng' },
    { icon: Target, value: '95%', label: 'Tỷ lệ đạt mục tiêu' },
    { icon: Award, value: '4.8/5', label: 'Đánh giá trung bình' },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-black text-white py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6" style={{fontFamily: 'Fredoka, cursive'}}>
               Kiểm soát cân nặng
              <span className="block text-gray-300 mt-2">
                một cách khoa học! 
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
               Ứng dụng tính toán calo và lập kế hoạch giảm cân thông minh, 
              giúp bạn đạt được mục tiêu sức khỏe một cách bền vững và vui vẻ! 
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/calculator"
                className="bg-white text-black px-8 py-4 rounded-xl font-bold hover:bg-gray-200 transition-all duration-300 flex items-center justify-center shadow-xl transform hover:scale-105"
                style={{textDecoration: 'none'}}
              >
                <span>Bắt đầu tính toán</span>
              </Link>
              <Link
                to="/diet-plans"
                className="border-2 border-white text-white px-8 py-4 rounded-xl font-bold hover:bg-white hover:text-black transition-all duration-300 flex items-center justify-center shadow-xl transform hover:scale-105"
                style={{textDecoration: 'none'}}
              >
                <span>Xem chế độ ăn</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="text-center transform hover:scale-105 transition-all duration-300">
                  <div className="flex justify-center mb-4">
                    <div className="bg-black text-white p-6 rounded-full shadow-xl">
                      <Icon size={40} />
                    </div>
                  </div>
                  <div className="text-4xl font-bold text-black mb-2" style={{fontFamily: 'Fredoka, cursive'}}>
                    {stat.value}
                  </div>
                  <div className="text-gray-600 font-semibold">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold text-black mb-6" style={{fontFamily: 'Fredoka, cursive'}}>
               Tính năng nổi bật
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Tất cả những gì bạn cần để bắt đầu hành trình khỏe mạnh và vui vẻ! 🎉
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Link
                  key={index}
                  to={feature.link}
                  className="group bg-white border-2 border-gray-200 rounded-2xl p-8 hover:shadow-2xl hover:border-black transition-all duration-300 transform hover:scale-105"
                  style={{textDecoration: 'none'}}
                >
                  <div className="flex justify-center mb-6">
                    <div className="bg-black text-white p-4 rounded-2xl group-hover:scale-110 transition-transform duration-300 shadow-lg">
                      <Icon size={32} />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-black mb-4 text-center group-hover:text-gray-700 transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 text-center mb-6 leading-relaxed">
                    {feature.description}
                  </p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-black text-white py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-8" style={{fontFamily: 'Fredoka, cursive'}}>
            Sẵn sàng bắt đầu hành trình khỏe mạnh?
          </h2>
          <div className="max-w-4xl mx-auto mb-12">
            <p className="text-xl text-gray-300 leading-relaxed mb-6">
              Hãy để chúng tôi giúp bạn tạo ra kế hoạch cá nhân hóa phù hợp với mục tiêu của bạn!
            </p>
            <p className="text-lg text-gray-400 leading-relaxed">
              Cùng nhau biến giấc mơ thành hiện thực với những công cụ tính toán chính xác và kế hoạch dinh dưỡng khoa học.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link
              to="/calculator"
              className="bg-white text-black px-12 py-6 rounded-2xl font-bold hover:bg-gray-200 transition-all duration-300 inline-flex items-center justify-center shadow-2xl transform hover:scale-105"
              style={{fontFamily: 'Fredoka, cursive', textDecoration: 'none'}}
            >
              <span>Tính toán ngay</span>
            </Link>
            <Link
              to="/diet-plans"
              className="border-2 border-white text-white px-12 py-6 rounded-2xl font-bold hover:bg-white hover:text-black transition-all duration-300 inline-flex items-center justify-center shadow-2xl transform hover:scale-105"
              style={{fontFamily: 'Fredoka, cursive', textDecoration: 'none'}}
            >
              <span>Khám phá ngay</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
