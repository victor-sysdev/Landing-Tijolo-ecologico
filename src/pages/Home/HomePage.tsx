import { PROJECT_IDENTITY } from '@/data';
import { useDocumentTitle } from '@/hooks';
import {
  GallerySection,
  HeroSection,
  MethodologySection,
  ProblemSection,
  ResearchSection,
  ResultsSection,
  SolutionSection,
  SupportSection,
  TeamSection,
} from '@/sections';

export function HomePage() {
  useDocumentTitle(PROJECT_IDENTITY.title);

  return (
    <>
      <HeroSection />
      <ProblemSection />
      <SolutionSection />
      <MethodologySection />
      <ResultsSection />
      <ResearchSection />
      <GallerySection />
      <TeamSection />
      <SupportSection />
    </>
  );
}
