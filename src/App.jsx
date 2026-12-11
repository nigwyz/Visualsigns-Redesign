import { Helmet } from "react-helmet-async";
import { Navigate, Route, Routes } from "react-router-dom";
import "./App.css";
import "./index.css";
import BrandHeader from "./components/redesign/BrandHeader.jsx";
import Footer from "./components/layout/Footer.jsx";
import Home from "./pages/Home.jsx";
import Placement from "./pages/Placement.jsx";

function HomePage() {
  return (
    <>
      <Helmet>
        <title>VisualSigns Academy — Languages, Professional Training & Workshops</title>
        <meta name="description" content="VisualSigns Academy offers professional language courses (English, French, Arabic), professional trainings, and creative workshops. Learn online or in-person with expert instructors." />
        <link rel="canonical" href="https://visualsignsacademy.com/" />
        <meta property="og:title" content="VisualSigns Academy — Languages, Professional Training & Workshops" />
        <meta property="og:description" content="Professional language courses, trainings, and workshops. Learn online or in-person with expert instructors." />
        <meta property="og:url" content="https://visualsignsacademy.com/" />
        <meta property="og:type" content="website" />
      </Helmet>
      <BrandHeader />
      <Home />
      <Footer />
    </>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/test" element={<Placement />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
