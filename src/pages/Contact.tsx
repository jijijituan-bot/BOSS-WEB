import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { contactInfo } from '@/lib/mockData';

export default function Contact() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />
      <main className="flex-grow py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
             <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Contact Us</h1>
             <div className="w-20 h-1 bg-blue-600 mx-auto rounded-full mb-6"></div>
             <p className="text-lg text-gray-600 max-w-2xl mx-auto">
               Our team is ready to assist you with any questions or needs
             </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
                 <h2 className="text-2xl font-bold text-gray-900 mb-6">Contact Information</h2>
                
                <ul className="space-y-6">
                  <li className="flex items-start">
                    <div className="bg-blue-100 p-3 rounded-full mr-4">
                      <i className="fa-solid fa-map-marker-alt text-blue-600"></i>
                    </div>
                    <div>
                       <h3 className="text-sm font-semibold text-gray-500 mb-1">Company Address</h3>
                      <p className="text-gray-700">{contactInfo.address}</p>
                    </div>
                  </li>
                  
                  <li className="flex items-start">
                    <div className="bg-blue-100 p-3 rounded-full mr-4">
                      <i className="fa-solid fa-phone text-blue-600"></i>
                    </div>
                    <div>
                       <h3 className="text-sm font-semibold text-gray-500 mb-1">Phone Number</h3>
                      <p className="text-gray-700">{contactInfo.phone}</p>
                    </div>
                  </li>
                  
                  <li className="flex items-start">
                    <div className="bg-blue-100 p-3 rounded-full mr-4">
                      <i className="fa-solid fa-envelope text-blue-600"></i>
                    </div>
                    <div>
                       <h3 className="text-sm font-semibold text-gray-500 mb-1">Email Address</h3>
                      <p className="text-gray-700">{contactInfo.email}</p>
                    </div>
                  </li>
                  
                  <li className="flex items-start">
                    <div className="bg-blue-100 p-3 rounded-full mr-4">
                      <i className="fa-solid fa-globe text-blue-600"></i>
                    </div>
                    <div>
                       <h3 className="text-sm font-semibold text-gray-500 mb-1">Official Website</h3>
                      <p className="text-gray-700">{contactInfo.website}</p>
                    </div>
                  </li>
                </ul>
                
                <div className="mt-8">
                    <h3 className="text-sm font-semibold text-gray-500 mb-4">Follow Us</h3>
                   <div className="flex space-x-4">
                     <div className="relative group">
                       <a href="#" className="bg-blue-100 p-3 rounded-full text-blue-600 hover:bg-blue-600 hover:text-white transition-colors">
                         <i className="fa-brands fa-weixin"></i>
                       </a>
                       <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 w-max opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-10">
                         <span className="bg-gray-800 text-white text-xs py-1 px-2 rounded whitespace-nowrap">敬请期待！</span>
                         <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 translate-y-1 w-2 h-2 bg-gray-800 rotate-45"></div>
                       </div>
                     </div>
                     <div className="relative group">
                       <a href="#" className="bg-blue-100 p-3 rounded-full text-blue-600 hover:bg-blue-600 hover:text-white transition-colors">
                         <i className="fa-brands fa-weibo"></i>
                       </a>
                       <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 w-max opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-10">
                         <span className="bg-gray-800 text-white text-xs py-1 px-2 rounded whitespace-nowrap">敬请期待！</span>
                         <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 translate-y-1 w-2 h-2 bg-gray-800 rotate-45"></div>
                       </div>
                     </div>
                     <div className="relative group">
                       <a href="#" className="bg-blue-100 p-3 rounded-full text-blue-600 hover:bg-blue-600 hover:text-white transition-colors">
                         <i className="fa-brands fa-linkedin"></i>
                       </a>
                       <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 w-max opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-10">
                         <span className="bg-gray-800 text-white text-xs py-1 px-2 rounded whitespace-nowrap">敬请期待！</span>
                         <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 translate-y-1 w-2 h-2 bg-gray-800 rotate-45"></div>
                       </div>
                     </div>
                     <div className="relative group">
                       <a href="#" className="bg-blue-100 p-3 rounded-full text-blue-600 hover:bg-blue-600 hover:text-white transition-colors">
                         <i className="fa-brands fa-youtube"></i>
                       </a>
                       <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 w-max opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-10">
                         <span className="bg-gray-800 text-white text-xs py-1 px-2 rounded whitespace-nowrap">敬请期待！</span>
                         <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 translate-y-1 w-2 h-2 bg-gray-800 rotate-45"></div>
                       </div>
                     </div>
                   </div>
                </div>
              </div>
            </div>
            
            <div>
              <div className="bg-white rounded-xl shadow-lg p-8">
                 <h2 className="text-2xl font-bold text-gray-900 mb-6">Send Message</h2>
                <form>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
                    <div>
                       <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                     <input
                       type="text"
                       id="name"
                       className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                       placeholder="Your Name"

                     />
                   </div>
                   <div>
                     <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                     <input
                       type="email"
                        id="email"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                         placeholder="Your Email"
                      />
                    </div>
                  </div>
                  
                  <div className="mb-6">
                     <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
                    <input
                      type="text"
                      id="subject"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                       placeholder="Message Subject"
                    />
                  </div>
                  
                  <div className="mb-6">
                     <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">Message Content</label>
                    <textarea
                      id="message"
                      rows={5}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                       placeholder="Please enter your message..."
                    ></textarea>
                  </div>
                  
                  <button
                    type="submit"
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-lg transition-colors shadow-md hover:shadow-lg"
                  >
                     Send Message
                    <i className="fa-solid fa-paper-plane ml-2"></i>
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}