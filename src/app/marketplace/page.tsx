import SecondaryNavMkt from '@/components/marketplace/SecondaryNavMkt';
import HeroMkt from '@/components/marketplace/HeroMkt';
import FeaturedCategories from '@/components/marketplace/FeaturedCategories';
import RecommendedProducts from '@/components/marketplace/RecommendedProducts';
import ProductGrid from '@/components/marketplace/ProductGrid';
import ProductDetail from '@/components/marketplace/ProductDetail';
import ProjectMaterialSuggestions from '@/components/marketplace/ProjectMaterialSuggestions';
import ServicesCrossPromo from '@/components/marketplace/ServicesCrossPromo';

export default function MarketplacePlatform() {
  return (
    <div className="bg-gray-50 min-h-screen">
      <SecondaryNavMkt />
      <HeroMkt />
      <FeaturedCategories />
      <RecommendedProducts />
      <ProductGrid />
      <ProductDetail />
      <ProjectMaterialSuggestions />
      <ServicesCrossPromo />
    </div>
  );
}
