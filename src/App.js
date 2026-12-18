
import { BrowserRouter, Routes, Route } from "react-router-dom";

import HomePage from "./component/HomePage";
import Navbar from "./component/Navbar";
import Footer from "./component/Footer";
import Addmission from "./component/Addmission";
import About from "./component/About";
import AboutInnerPage from "./pages/AboutInnerPage";
import Contact from "./component/Contact";
import Gallery from "./component/Gallery";
import StudentLifeGallery from "./component/StudentLifeGallery";
import OurTeam from "./component/OurTeam";

import StudentLifeDetails from "./component/StudentLifeDetails";
import { Service } from "./component/Service";
import ServiceDetails from "./pages/ServiceDetails";

import AdminLogin from "./component/AdminLogin";
import AdmissionPopup from "./component/AdmissionPopup";
import AdminDashboard from "./component/AdminDashboard";
import Career from "./component/CareerPage";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <AdmissionPopup />

      <Routes>
        <Route path="/" element={<HomePage />} />

        {/* About Us */}
        <Route path="/about" element={<About />} />
        <Route path="/about/team" element={<OurTeam />} />
        <Route path="/about/:slug" element={<AboutInnerPage />} />

        {/* Services */}
        <Route path="/services" element={<Service />} />
        <Route path="/services/:slug" element={<ServiceDetails />} />

        {/* Other Pages */}
        <Route path="/admission" element={<Addmission />} />
    <Route path="/gallery/:slug" element={<StudentLifeGallery />} />
<Route path="/student-life/:slug" element={<StudentLifeDetails />} />
<Route path="/gallery/:slug" element={<StudentLifeDetails />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/admin" element={<AdminLogin />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/career" element={<Career />} />

      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;
