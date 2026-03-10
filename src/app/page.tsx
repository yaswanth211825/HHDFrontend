import SecondaryNavSvc from '@/components/services/SecondaryNavSvc';
import HeroSvc from '@/components/services/HeroSvc';
import BuildingJourney from '@/components/services/BuildingJourney';
import PlansOverview from '@/components/services/PlansOverview';
import PackageMatrix from '@/components/services/PackageMatrix';
import MaterialsGallery from '@/components/services/MaterialsGallery';
import PlanProjectExamples from '@/components/services/PlanProjectExamples';
import ComparisonVideos from '@/components/services/ComparisonVideos';
import ProjectWizard from '@/components/services/ProjectWizard';
import FeaturedFloorPlans from '@/components/services/FeaturedFloorPlans';
import SimilarProjects from '@/components/services/SimilarProjects';
import MaterialsCrossPromo from '@/components/services/MaterialsCrossPromo';
import PlaygroundPreview from '@/components/services/PlaygroundPreview';
import TrustIndicators from '@/components/home/TrustIndicators';

export default function Home() {
  return (
    <>
      <SecondaryNavSvc />
      <HeroSvc />
      <div id="services">
        <BuildingJourney />
      </div>
      <PlansOverview />
      <PackageMatrix />
      <MaterialsGallery />
      <PlanProjectExamples />
      <ComparisonVideos />
      <div id="start">
        <ProjectWizard />
      </div>
      <div id="floor-plans">
        <FeaturedFloorPlans />
      </div>
      <div id="projects">
        <SimilarProjects />
      </div>
      <MaterialsCrossPromo />
      <PlaygroundPreview />
      <TrustIndicators />
    </>
  );
}
