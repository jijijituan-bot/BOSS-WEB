import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { products } from '@/lib/mockData';

export default function Products() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />
      <main className="flex-grow py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
             <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Product Center</h1>
            <div className="w-20 h-1 bg-blue-600 mx-auto rounded-full mb-6"></div>
             <p className="text-lg text-gray-600 max-w-2xl mx-auto">
               Boshi Technology offers a variety of precision automation equipment and solutions to meet custom needs across different industries
             </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
             {products.map((product, index) => {
               // 使用与ProductSection相同的图片URL数组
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
                  <div className="relative h-64 overflow-hidden bg-gray-100">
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
                       Product Details

                        <i className="fa-solid fa-arrow-right ml-2 text-sm"></i>
                      </a>
                      <button className="p-2 rounded-full bg-gray-100 text-gray-600 hover:bg-blue-100 hover:text-blue-600 transition-colors">
                        <i className="fa-solid fa-heart-o"></i>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}