import { bannerData } from '@/lib/mockData';

export function Banner() {
  const { title, subtitle, ctaText, imageUrl } = bannerData;
  
  const bannerImageUrl = imageUrl;
  

  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-blue-900 to-blue-800">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(255,255,255,0.15)_0%,_transparent_50%)]"></div>
        <div className="absolute top-0 left-0 w-full h-full bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiMyMDIwMjAiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDM0aDR2LTRoLTR2NHptMC04aDR2LTRoLTR2NHptLTItMTZoNHYtNGgtNHY0em0tMi04aDR2LTRoLTR2NHptLTItOGg0di00aC00djR6Ii8+PC9nPjwvZz48L3N2Zz4=')]"></div>
      </div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="relative z-10 grid md:grid-cols-2 gap-8 items-center">
          <div className="text-center md:text-left">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight mb-4">
               BOSS TECHNOLOGY
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-lg mx-auto md:mx-0">
              {subtitle}
            </p>
            <div className="flex justify-center md:justify-start">
              <a 
                href="#products" 
                className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-blue-900 bg-white hover:bg-blue-50 transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300"
              >
                {ctaText}
                <i className="fa-solid fa-arrow-right ml-2"></i>
              </a>
            </div>
          </div>
          
           <div className="relative h-64 md:h-80 lg:h-96 rounded-xl overflow-hidden shadow-2xl">
             <img 
               src={bannerImageUrl} 
               alt="深圳市博视科技有限公司" 
               className="absolute inset-0 w-full h-full object-cover"
               />
               <img 
                 src="https://lf-code-agent.coze.cn/obj/x-ai-cn/127771432194/attachment/微信圖片_〉〇〉「-〇』-〇」_〈〇「』「「_『」【_20250808100401.png" 
                alt="BOSS TECHNOLOGY Lobby" 
                className="absolute inset-0 w-full h-full object-cover opacity-20 mix-blend-overlay"
              />
           </div>
        </div>
      </div>
      
      {/* Decorative elements */}
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white to-transparent"></div>
      <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-blue-500 rounded-full filter blur-3xl opacity-20 animate-pulse"></div>
      <div className="absolute bottom-1/3 left-1/3 w-96 h-96 bg-cyan-500 rounded-full filter blur-3xl opacity-10 animate-pulse" style={{animationDelay: '1s'}}></div>
    </section>
  );
}
