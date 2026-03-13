import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { cn } from '@/lib/utils';

export function Header() {
  const [searchQuery, setSearchQuery] = useState('');
  
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // 在实际应用中，这里会触发搜索逻辑
    if (searchQuery.trim()) {
      alert(`搜索内容: ${searchQuery}`);
    }
  };
  
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 shadow-sm">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
             <div className="flex-shrink-0 flex items-center">
                <img 
                 src="https://lf-code-agent.coze.cn/obj/x-ai-cn/127771432194/attachment/LOGO_20250808095449.png" 
                 alt="Logo" 
                 className="w-8 h-8 object-contain bg-transparent"
               />
                <span className="ml-3 text-lg font-bold text-gray-900 tracking-wide">BOSS TECHNOLOGY</span>
            </div>
          </div>
          
          {/* Search Bar - Desktop */}
          <div className="hidden md:flex items-center flex-1 max-w-md mx-8">
            <form onSubmit={handleSearch} className="relative w-full">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products, technologies or solutions..."
                className="w-full py-2 pl-10 pr-4 text-sm rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"

              />
              <button 
                type="submit"
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-blue-600 transition-colors"
              >
                <i className="fa-solid fa-search"></i>
              </button>
            </form>
          </div>
          
            {/* Navigation */}
             <nav className="hidden md:flex items-center space-x-8">
              <NavLink 
                to="/" 
                className={({ isActive }) => 
                  isActive 
                    ? "text-blue-600 font-medium" 
                    : "text-gray-600 hover:text-blue-600 font-medium transition-colors"
                }
                end
              >
                Home
              </NavLink>
              <NavLink 
                to="/products" 
                className={({ isActive }) => 
                  isActive 
                    ? "text-blue-600 font-medium" 
                    : "text-gray-600 hover:text-blue-600 font-medium transition-colors"
                }
              >
                Products
              </NavLink>

              <NavLink 
                to="/about" 
                className={({ isActive }) => 
                  isActive 
                    ? "text-blue-600 font-medium" 
                    : "text-gray-600 hover:text-blue-600 font-medium transition-colors"
                }
              >
                About Us
              </NavLink>
              <NavLink 
                to="/contact" 
                className={({ isActive }) => 
                  isActive 
                    ? "text-blue-600 font-medium" 
                    : "text-gray-600 hover:text-blue-600 font-medium transition-colors"
                }
              >
                Contact
              </NavLink>
            </nav>
          
          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button type="button" className="text-gray-500 hover:text-gray-900">
              <i className="fa-solid fa-bars text-xl"></i>
            </button>
          </div>
        </div>
        
        {/* Mobile search bar */}
        <div className="md:hidden pb-4">
          <form onSubmit={handleSearch} className="relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="搜索产品、技术或解决方案..."
              className="w-full py-2 pl-10 pr-4 text-sm rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <button 
              type="submit"
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-blue-600"
            >
              <i className="fa-solid fa-search"></i>
            </button>
          </form>
        </div>
      </div>
    </header>
  );
}
