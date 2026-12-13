import { Navigate, Route, Routes } from "react-router-dom";
import SiteHeader from "./components/SiteHeader.jsx";
import SiteFooter from "./components/SiteFooter.jsx";
import HomePage from "./pages/HomePage.jsx";
import PlaceholderPage from "./pages/PlaceholderPage.jsx";
import ContactPage from "./pages/ContactPage.jsx";

export default function App() {
  return (
    <>
      <SiteHeader />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/portraits" element={<PlaceholderPage title="Portraits" />} />
        <Route path="/editorial" element={<PlaceholderPage title="Editorial" />} />
        <Route path="/stories" element={<PlaceholderPage title="Stories" />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <SiteFooter />
    </>
  );
}
