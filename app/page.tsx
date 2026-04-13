import Navigation from '@/components/navigation';
import HeroSection from '@/components/hero-section';
import SocialBox from '@/components/social-box';
import MarqueeBand from '@/components/marquee-band';
import AboutSection from '@/components/about-section';
import ProjectsSection from '@/components/projects-section';
import ResultsSection from '@/components/results-section';
import VideosSection from '@/components/videos-section';
import ContactSection from '@/components/contact-section';
import Footer from '@/components/footer';

export default function Home() {
  return (
    <main className="relative">
      <Navigation />
      <HeroSection />
      <SocialBox />
      <MarqueeBand />
      <AboutSection />
      <ProjectsSection />
      <MarqueeBand />
      <ResultsSection />
      <VideosSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
