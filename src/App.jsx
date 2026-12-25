import { matchPath, Navigate, Route, Routes, useLocation } from "react-router-dom";
import SiteHeader from "./components/SiteHeader.jsx";
import SiteFooter from "./components/SiteFooter.jsx";
import HomePage from "./pages/HomePage.jsx";
import PlaceholderPage from "./pages/PlaceholderPage.jsx";
import ContactPage from "./pages/ContactPage.jsx";
import CollectionsLanding from "./pages/CollectionsLanding.jsx";

const comingSoonPaths = ["/couple", "/kids", "/man", "/shop"];

export default function App() {
  const { pathname } = useLocation();
  const isCollectionLanding = pathname === "/" || pathname === "/collections";

  const isComingSoon = comingSoonPaths.some((path) => matchPath(path, pathname));

  return (
    <>
      {!isCollectionLanding && <SiteHeader />}
      <Routes>
        <Route path="/" element={<CollectionsLanding />} />
        <Route path="/collections" element={<CollectionsLanding galleryOnly />} />
        <Route path="/women" element={<HomePage />} />
        {comingSoonPaths.map((path) => (
          <Route key={path} path={path} element={<PlaceholderPage comingSoon />} />
        ))}
        <Route path="/portraits" element={<PlaceholderPage title="Portraits" />} />
        <Route path="/editorial" element={<PlaceholderPage title="Editorial" />} />
        <Route path="/stories" element={<PlaceholderPage title="Stories" />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      {!isCollectionLanding && !isComingSoon && <SiteFooter />}
    </>
  );
}
