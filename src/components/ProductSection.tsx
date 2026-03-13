import { products } from '@/lib/mockData';

export function ProductSection() {
  return (
    <section id="products" className="py-16 md:py-24 bg-gray-50">
       <div className="container mx-auto px-4 sm:px-6 lg:px-8">
         <div className="text-center mb-16">
           <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Main Products</h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto mb-6 rounded-full"></div>
           <p className="text-lg text-gray-600 max-w-2xl mx-auto">
             Boshi Precision Optical Instruments is committed to providing high-quality optical solutions for scientific research, industrial inspection, precision measurement, and other fields
           </p>
        </div>
        
         <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
           {products.map((product, index) => {
             // 定义用户提供的三张图片URL
             const productImageUrls = [
               "https://lf-code-agent.coze.cn/obj/x-ai-cn/127771432194/attachment/c46bd3aec881b82f1cdbff70f219ed08_20250808101348.jpg",
               "https://lf-code-agent.coze.cn/obj/x-ai-cn/127771432194/attachment/300151ce25368165bce468164eedae75_20250808101401.jpg",
               "https://lf-code-agent.coze.cn/obj/x-ai-cn/127771432194/attachment/39c1a071bd785265bf9c0e8e777029c2_20250808101415.jpg"
             ];
             const productImageUrl = productImageUrls[index];
            
            return (
              <div 
                key={product.id} 
                className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 group border border-gray-100"
              >
                 {/* 添加相框样式：白色背景、灰色边框和阴影效果 */}
                 <div className="relative h-64 overflow-hidden bg-white p-4 border-4 border-gray-200 shadow-lg">
                  <img 
                    src={productImageUrl} 
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-4 right-4 bg-blue-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
                    {product.category}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-gray-600 mb-4">
                    {product.description}
                  </p>
                  <div className="flex justify-between items-center">
                    <a 
                      href="#" 
                      className="text-blue-600 font-medium hover:text-blue-800 transition-colors flex items-center"
                    >
                      Learn More

                      <i className="fa-solid fa-arrow-right ml-2 text-sm"></i>
                    </a>

                  </div>
                </div>
              </div>
            );
          })}
        </div>
        
        <div className="text-center mt-12">
           <a 
             href="#" 
             className="inline-flex items-center px-6 py-3 border border-blue-600 text-base font-medium rounded-md text-blue-600 bg-white hover:bg-blue-50 transition-colors"
           >
             View All Products
             <i className="fa-solid fa-arrow-right ml-2"></i>
          </a>
        </div>
      </div>
    </section>
  );
}
