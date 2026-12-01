import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ServiceDetailPage from './pages/ServiceDetailPage';
import HearingAidsCochlearPage from './pages/HearingAidsCochlearPage';
import AssessmentPage from './pages/AssessmentPage';
import ConcernsPage from './pages/ConcernsPage';
import ParentGuidancePage from './pages/ParentGuidancePage';
import ParentResourcesPage from './pages/ParentResourcesPage';
import BlogListingPage from './pages/BlogListingPage';
import BlogDetailPage from './pages/BlogDetailPage';
import ContactPage from './pages/ContactPage';
import BookAppointmentPage from './pages/BookAppointmentPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <HelmetProvider>
      <MotionConfig reducedMotion="user">
        <BrowserRouter>
          <ScrollToTop />
          <div className="min-h-screen flex flex-col bg-[#F5FAFF] text-[#123C78]">
            <Navbar />
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route
                  path="/services/pediatric-audiology"
                  element={<ServiceDetailPage slug="pediatric-audiology" />}
                />
                <Route
                  path="/services/speech-language-therapy"
                  element={<ServiceDetailPage slug="speech-language-therapy" />}
                />
                <Route
                  path="/services/occupational-therapy"
                  element={<ServiceDetailPage slug="occupational-therapy" />}
                />
                <Route
                  path="/services/sensory-integration"
                  element={<ServiceDetailPage slug="sensory-integration" />}
                />
                <Route
                  path="/services/special-education"
                  element={<ServiceDetailPage slug="special-education" />}
                />
                <Route
                  path="/services/early-intervention"
                  element={<ServiceDetailPage slug="early-intervention" />}
                />
                <Route
                  path="/hearing-aids-cochlear-implant-rehabilitation"
                  element={<HearingAidsCochlearPage />}
                />
                <Route path="/child-development-assessment" element={<AssessmentPage />} />
                <Route path="/concerns-we-support" element={<ConcernsPage />} />
                <Route path="/parent-guidance" element={<ParentGuidancePage />} />
                <Route path="/parent-resources" element={<ParentResourcesPage />} />
                <Route path="/blogs" element={<BlogListingPage />} />
                <Route path="/blogs/:slug" element={<BlogDetailPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/book-appointment" element={<BookAppointmentPage />} />
                <Route path="*" element={<HomePage />} />
              </Routes>
            </main>
            <Footer />
            <WhatsAppButton />
          </div>
        </BrowserRouter>
      </MotionConfig>
    </HelmetProvider>
  );
}
