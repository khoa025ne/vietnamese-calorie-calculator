import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Calculator, Utensils, Dumbbell, BookOpen, Menu, X } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navigation = [
    { name: 'Trang chủ', href: '/', icon: null },
    { name: 'Tính toán Calo', href: '/calculator', icon: Calculator },
    { name: 'Chế độ ăn', href: '/diet-plans', icon: Utensils },
    { name: 'Tập luyện', href: '/exercise-plans', icon: Dumbbell },
    { name: 'Blog', href: '/blog', icon: BookOpen },
  ];

  return (
    <header className="bg-white shadow-xl border-b-4 border-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link to="/" className="header-brand">
              🌟 CalorieFit
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            {navigation.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`flex items-center space-x-2 px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-300 ${
                    location.pathname === item.href
                      ? 'bg-black text-white shadow-lg transform scale-105'
                      : 'text-black hover:bg-gray-100 hover:text-black hover:shadow-md hover:transform hover:scale-105'
                  }`}
                >
                  {Icon && <Icon size={20} />}
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </nav>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-black hover:text-gray-600 focus:outline-none p-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-2 bg-gray-50 rounded-xl mt-4 shadow-lg">
              {navigation.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    className={`flex items-center space-x-3 block px-4 py-3 rounded-xl text-base font-semibold transition-all duration-300 ${
                      location.pathname === item.href
                        ? 'bg-purple-500 text-white shadow-lg'
                        : 'text-gray-700 hover:bg-indigo-500 hover:text-white'
                    }`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {Icon && <Icon size={20} />}
                    <span>{item.name}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
