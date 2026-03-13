import { contactInfo } from '@/lib/mockData';

export function Footer() {
  const { companyName, address, phone, email, website } = contactInfo;
  
  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div>
           <div className="flex items-center mb-4">
                <img 
                  src="https://lf-code-agent.coze.cn/obj/x-ai-cn/127771432194/attachment/LOGO_20250808100048.png" 
                  alt="BOSS TECHNOLOGY Logo" 
                  className="w-8 h-8 object-contain bg-transparent"
                />
                <span className="ml-3 text-xl font-bold text-white">BOSS TECHNOLOGY</span>
            </div>
             <p className="text-gray-400 mb-4">
               Specializing in precision optical instrument R&D and manufacturing, providing excellent optical solutions for global customers.
              </p>
              <div className="flex space-x-4">
                <div className="relative group">
                  <a href="#" className="bg-gray-800 p-3 rounded-full text-gray-400 hover:bg-gray-700 hover:text-white transition-colors">
                    <i className="fa-brands fa-linkedin text-xl"></i>
                  </a>
                  <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 w-max opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-10">
                    <span className="bg-gray-800 text-white text-xs py-1 px-2 rounded whitespace-nowrap">敬请期待！</span>
                    <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 translate-y-1 w-2 h-2 bg-gray-800 rotate-45"></div>
                  </div>
                </div>
                <div className="relative group">
                  <a href="#" className="bg-gray-800 p-3 rounded-full text-gray-400 hover:bg-gray-700 hover:text-white transition-colors">
                    <i className="fa-brands fa-twitter text-xl"></i>
                  </a>
                  <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 w-max opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-10">
                    <span className="bg-gray-800 text-white text-xs py-1 px-2 rounded whitespace-nowrap">敬请期待！</span>
                    <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 translate-y-1 w-2 h-2 bg-gray-800 rotate-45"></div>
                  </div>
                </div>
                <div className="relative group">
                  <a href="#" className="bg-gray-800 p-3 rounded-full text-gray-400 hover:bg-gray-700 hover:text-white transition-colors">
                    <i className="fa-brands fa-youtube text-xl"></i>
                  </a>
                  <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 w-max opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-10">
                    <span className="bg-gray-800 text-white text-xs py-1 px-2 rounded whitespace-nowrap">敬请期待！</span>
                    <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 translate-y-1 w-2 h-2 bg-gray-800 rotate-45"></div>
                  </div>
                </div>
                <div className="relative group">
                  <a href="#" className="bg-gray-800 p-3 rounded-full text-gray-400 hover:bg-gray-700 hover:text-white transition-colors">
                    <i className="fa-brands fa-instagram text-xl"></i>
                  </a>
                  <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 w-max opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-10">
                    <span className="bg-gray-800 text-white text-xs py-1 px-2 rounded whitespace-nowrap">敬请期待！</span>
                    <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 translate-y-1 w-2 h-2 bg-gray-800 rotate-45"></div>
                  </div>
                </div>
              </div>
           </div>
          
           <div>
             <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
             <ul className="space-y-2">
               <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Home</a></li>
               <li><a href="#" className="text-gray-400 hover:text-white transition-colors">About Us</a></li>
               <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Products</a></li>
               <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Technology</a></li>
               <li><a href="#" className="text-gray-400 hover:text-white transition-colors">News</a></li>
               <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>
          
           <div>
             <h3 className="text-lg font-semibold mb-4">Product Series</h3>
             <ul className="space-y-2">
               <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Scientific Instruments</a></li>
               <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Industrial Optics</a></li>
               <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Measurement Systems</a></li>
               <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Optical Components</a></li>
               <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Custom Solutions</a></li>
            </ul>
          </div>
          
           <div>
             <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <i className="fa-solid fa-map-marker text-blue-400 mt-1 mr-3"></i>
                <span className="text-gray-400">{address}</span>
              </li>
              <li className="flex items-center">
                <i className="fa-solid fa-phone text-blue-400 mr-3"></i>
                <span className="text-gray-400">{phone}</span>
              </li>
              <li className="flex items-center">
                <i className="fa-solid fa-envelope text-blue-400 mr-3"></i>
                <span className="text-gray-400">{email}</span>
              </li>
              <li className="flex items-center">
                <i className="fa-solid fa-globe text-blue-400 mr-3"></i>
                <span className="text-gray-400">{website}</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 pt-8 mt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
              <p className="text-gray-500 text-sm mb-4 md:mb-0">
               © {new Date().getFullYear()} {companyName}. All Rights Reserved.
             </p>

          </div>
        </div>
      </div>
    </footer>
  );
}
