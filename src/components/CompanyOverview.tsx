import { companyOverview } from '@/lib/mockData';

export function CompanyOverview() {
  const { content, established, location, mainBusiness } = companyOverview;
  
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-12">
           <h2 className="text-3xl font-bold text-gray-900 mb-4">About Boss Tech</h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto rounded-full"></div>
        </div>
        
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="bg-gray-50 p-8 rounded-xl shadow-sm">
            <p className="text-gray-700 mb-6 leading-relaxed">
              {content}
            </p>
            
            <div className="grid grid-cols-2 gap-6 mt-8">
              <div className="flex items-start">
                <div className="bg-blue-100 p-3 rounded-full mr-4">
                  <i className="fa-solid fa-building text-blue-600"></i>
                </div>
                  <div>
                    <h3 className="text-sm font-semibold text-gray-500 mb-1">Established</h3>
                    <p className="text-lg font-medium text-gray-900">{established}</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="bg-blue-100 p-3 rounded-full mr-4">
                  <i className="fa-solid fa-map-marker-alt text-blue-600"></i>
                </div>
                 <div>
                   <h3 className="text-sm font-semibold text-gray-500 mb-1">Headquarters</h3>
                   <p className="text-lg font-medium text-gray-900">{location}</p>
                </div>
              </div>
            </div>
          </div>
          
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-4">Main Business</h3>
            <ul className="space-y-3">
              {mainBusiness.map((business, index) => (
                <li key={index} className="flex items-center">
                  <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center mr-3 flex-shrink-0">
                    <i className="fa-solid fa-check text-blue-600 text-sm"></i>
                  </div>
                  <span className="text-gray-700">{business}</span>
                </li>
              ))}
            </ul>
            
             <div className="mt-8">
               <a 
                 href="/about" 
                 className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 transition-colors shadow-md hover:shadow-lg"
               >
                 Learn More About Us
                 <i className="fa-solid fa-arrow-right ml-2"></i>
               </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}