import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { companyOverview } from '@/lib/mockData';

export default function About() {
  const { title, content, established, location, mainBusiness } = companyOverview;
  
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />
      <main className="flex-grow py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">About Boss Tech</h1>
            <div className="w-20 h-1 bg-blue-600 mx-auto rounded-full"></div>
          </div>
          
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            <div className="md:flex">
              <div className="md:w-1/2">
                <img 
                  src="https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=Modern%20technology%20company%20office%2C%20clean%20design%2C%20blue%20tones&sign=a3ac88975acb5a1decedd8695b7f10dd" 
                  alt="博视科技办公环境" 
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-8 md:p-12 md:w-1/2">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Company Profile</h2>
                <div className="prose prose-blue max-w-none text-gray-700">
                  <p className="mb-6 leading-relaxed">
                    {content}
                  </p>
                  
                  <div className="grid grid-cols-2 gap-6 my-8">
                    <div className="flex items-start">
                      <div className="bg-blue-100 p-3 rounded-full mr-3">
                        <i className="fa-solid fa-calendar-alt text-blue-600"></i>
                      </div>
                      <div>
                        <h3 className="text-sm font-semibold text-gray-500 mb-1">Established</h3>
                        <p className="text-lg font-medium text-gray-900">{established}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start">
                      <div className="bg-blue-100 p-3 rounded-full mr-3">
                        <i className="fa-solid fa-map-marker-alt text-blue-600"></i>
                      </div>
                      <div>
                         <h3 className="text-sm font-semibold text-gray-500 mb-1">Headquarters</h3>
                        <p className="text-lg font-medium text-gray-900">{location}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="mt-16">
            <div className="text-center mb-12">
               <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">Main Business</h2>
              <div className="w-20 h-1 bg-blue-600 mx-auto rounded-full"></div>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {mainBusiness.map((business, index) => (
                <div key={index} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                  <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center mb-4">
                    <i className="fa-solid fa-cogs text-blue-600"></i>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{business}</h3>
                  <p className="text-gray-600 text-sm">
                    Providing professional {business.toLowerCase()} solutions to meet customer customization needs

                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}