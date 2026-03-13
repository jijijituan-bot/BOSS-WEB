import { Header } from '@/components/Header';
import { Banner } from '@/components/Banner';
import { ProductSection } from '@/components/ProductSection';
import { Footer } from '@/components/Footer';
import { CompanyOverview } from '@/components/CompanyOverview';

export default function Home() {
   return (
     <div className="min-h-screen flex flex-col bg-gray-50">
       <Header />
        <main className="flex-grow">
          <Banner />
          <CompanyOverview />
          <ProductSection />
        </main>
       <Footer />
     </div>
   );
 }