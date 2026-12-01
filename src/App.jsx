import { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import FloatingActions from "./components/FloatingActions";
import Loader from "./components/Loader";
import CreatorModal from "./components/CreatorModal";
import InquiryModal from "./components/InquiryModal";
import ScrollEffect from "./components/ScrollEffect";

import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";
import CreatorsPage from "./pages/CreatorsPage";
import FindInfluservPage from "./pages/FindInfluservPage";
import TalentPage from "./pages/TalentPage";
import TalentManagementPage from "./pages/TalentManagementPage";
import ExperiencesPage from "./pages/ExperiencesPage";
import AcademyPage from "./pages/AcademyPage";
import SocialPage from "./pages/SocialPage";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  const [loading, setLoading] = useState(true);
  const [activeCreator, setActiveCreator] = useState(null);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [inquiryCreator, setInquiryCreator] = useState(null);

  useEffect(() => {
    const finishLoading = () => setLoading(false);

    if (document.readyState === "complete") {
      finishLoading();
      return;
    }

    window.addEventListener("load", finishLoading, { once: true });
    const safetyTimer = setTimeout(finishLoading, 1800);

    return () => {
      window.removeEventListener("load", finishLoading);
      clearTimeout(safetyTimer);
    };
  }, []);

  const handleOpenInquiry = (creator = null) => {
    setInquiryCreator(creator);
    setInquiryOpen(true);
  };

  return (
    <Router>
      <Loader isLoading={loading} />
      <ScrollEffect />
      <ScrollToTop />

      <div className="flex min-h-screen flex-col bg-[#120B1E] text-white">
        <Navbar onOpenInquiry={handleOpenInquiry} />

        <main className="flex-1 pt-20">
          <Routes>
            <Route
              path="/"
              element={
                <HomePage
                  onOpenInquiry={handleOpenInquiry}
                  onSelectCreator={(creator) => setActiveCreator(creator)}
                />
              }
            />
            <Route
              path="/about"
              element={<AboutPage onOpenInquiry={handleOpenInquiry} />}
            />
            <Route
              path="/contact"
              element={<ContactPage onOpenInquiry={handleOpenInquiry} />}
            />
            <Route
              path="/creators"
              element={
                <CreatorsPage
                  onOpenInquiry={handleOpenInquiry}
                  onSelectCreator={(creator) => setActiveCreator(creator)}
                />
              }
            />
            <Route
              path="/academy"
              element={<AcademyPage onOpenInquiry={handleOpenInquiry} />}
            />
            <Route
              path="/find-influserv"
              element={
                <FindInfluservPage
                  onOpenInquiry={handleOpenInquiry}
                  onSelectCreator={(creator) => setActiveCreator(creator)}
                />
              }
            />
            <Route
              path="/talent"
              element={
                <TalentPage
                  onOpenInquiry={handleOpenInquiry}
                  onSelectCreator={(creator) => setActiveCreator(creator)}
                />
              }
            />
            <Route
              path="/talent-management"
              element={<TalentManagementPage onOpenInquiry={handleOpenInquiry} />}
            />
            <Route
              path="/experiences"
              element={<ExperiencesPage onOpenInquiry={handleOpenInquiry} />}
            />
            <Route
              path="/social"
              element={<SocialPage onOpenInquiry={handleOpenInquiry} />}
            />
          </Routes>
        </main>

        <Footer onOpenInquiry={handleOpenInquiry} />

        {/* Sticky WhatsApp, Phone, Mail & Scroll-Up */}
        <FloatingActions
          whatsappNumber="919876543210"
          phoneNumber="+919876543210"
          email="hello@influservcollective.com"
        />

        <CreatorModal
          creator={activeCreator}
          onClose={() => setActiveCreator(null)}
          onBook={(creator) => handleOpenInquiry(creator)}
        />

        <InquiryModal
          isOpen={inquiryOpen}
          selectedCreator={inquiryCreator}
          onClose={() => setInquiryOpen(false)}
        />
      </div>
    </Router>
  );
}