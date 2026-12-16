import Navigation from '@/components/navigation';
import HeroSection from '@/components/hero-section';
import AboutSection from '@/components/about-section';
import CaseSection from '@/components/case-section';
import VideosSection from '@/components/videos-section';
import MetricsSection from '@/components/metrics-section';
import ContactSection from '@/components/contact-section';
import Footer from '@/components/footer';

export default function Home() {
  return (
    <main className="relative">
      <Navigation />
      <HeroSection />
      <AboutSection />
      <CaseSection id="content" section="content" titleKey="content.title" leadKey="content.lead" deco="orbit" />
      <VideosSection />
      <CaseSection id="branding" section="branding" titleKey="branding.title" leadKey="branding.lead" showLogos deco="arch" />
      <CaseSection id="cm" section="cm" titleKey="cm.title" leadKey="cm.lead" />
      <MetricsSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
