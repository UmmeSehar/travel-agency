import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { HomePage } from './pages/HomePage';
import { WhyUsPage } from './pages/WhyUsPage';
import { AboutUsPage } from './pages/AboutUsPage';
import { PackagesHubPage } from './pages/PackagesHubPage';
import { UmrahPackagesPage } from './pages/UmrahPackagesPage';
import { HoneymoonPage } from './pages/HoneymoonPage';
import { SeasonalValentinePage } from './pages/SeasonalValentinePage';
import { InternationalPage } from './pages/InternationalPage';
import { DomesticPage } from './pages/DomesticPage';
import { GroupFamilyPage } from './pages/GroupFamilyPage';
import { VisaAssistancePage } from './pages/VisaAssistancePage';
import { GalleryPage } from './pages/GalleryPage';
import { ReviewsPage } from './pages/ReviewsPage';
import { ContactPage } from './pages/ContactPage';

export function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          {/* 1. Home */}
          <Route path="/" element={<HomePage />} />

          {/* 2. Why Us */}
          <Route path="/why-us" element={<WhyUsPage />} />

          {/* 3. About Us */}
          <Route path="/about" element={<AboutUsPage />} />

          {/* 4. Gallery / Visual Journal */}
          <Route path="/gallery" element={<GalleryPage />} />

          {/* 5. Traveler Stories / Reviews */}
          <Route path="/reviews" element={<ReviewsPage />} />

          {/* 6. Master Packages Hub */}
          <Route path="/packages" element={<PackagesHubPage />} />

          {/* 7. Dedicated Long-Form Package & Visa Sub-Routes */}
          <Route path="/packages/umrah" element={<UmrahPackagesPage />} />
          <Route path="/packages/honeymoon" element={<HoneymoonPage />} />
          <Route path="/packages/seasonal-valentine" element={<SeasonalValentinePage />} />
          <Route path="/packages/international" element={<InternationalPage />} />
          <Route path="/packages/domestic" element={<DomesticPage />} />
          <Route path="/packages/group-family" element={<GroupFamilyPage />} />
          <Route path="/visa-assistance" element={<VisaAssistancePage />} />

          {/* 8. Contact & Inquiry Form */}
          <Route path="/contact" element={<ContactPage />} />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
