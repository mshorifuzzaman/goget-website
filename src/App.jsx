import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import SiteLayout from './components/SiteLayout';
import Home from './pages/Home';
import AddOns from './pages/AddOns';
import Gyms from './pages/Gyms';
import AdminDashboard from './pages/AdminDashboard';
import Automotive from './pages/Automotive';
import Contractors from './pages/Contractors';
import Construction from './pages/Construction';
import Testimonials from './pages/Testimonials';
import About from './pages/About';
import Services from './pages/Services';
import Restaurants from './pages/Restaurants';
import Incorporation from './pages/Incorporation';
import OneTimeServices from './pages/OneTimeServices';
import CareHomes from './pages/CareHomes';
import Offer149 from './pages/Offer149';
import Pricing from './pages/Pricing';
import Book from './pages/Book';
import BeautySalons from './pages/BeautySalons';
import Retail from './pages/Retail';
import Blog from './pages/Blog';
import Indigenous from './pages/Indigenous';
import ServiceBookkeeping from './pages/ServiceBookkeeping';
import ServicePayroll from './pages/ServicePayroll';
import ServiceTax from './pages/ServiceTax';
import ServiceGST from './pages/ServiceGST';
import AgentChat from './pages/AgentChat';
import WomenEntrepreneurs from './pages/WomenEntrepreneurs';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Legacy uppercase redirects — keep old URLs working */}
        <Route path="/Home" element={<Navigate to="/" replace />} />
        <Route path="/AddOns" element={<Navigate to="/addons" replace />} />
        <Route path="/Gyms" element={<Navigate to="/gyms" replace />} />
        <Route path="/Automotive" element={<Navigate to="/automotive" replace />} />
        <Route path="/Contractors" element={<Navigate to="/contractors" replace />} />
        <Route path="/Construction" element={<Navigate to="/construction" replace />} />
        <Route path="/Testimonials" element={<Navigate to="/testimonials" replace />} />
        <Route path="/About" element={<Navigate to="/about" replace />} />
        <Route path="/Services" element={<Navigate to="/services" replace />} />
        <Route path="/Restaurants" element={<Navigate to="/restaurants" replace />} />
        <Route path="/Incorporation" element={<Navigate to="/incorporation" replace />} />
        <Route path="/OneTimeServices" element={<Navigate to="/onetimeservices" replace />} />
        <Route path="/CareHomes" element={<Navigate to="/carehomes" replace />} />
        <Route path="/Offer149" element={<Navigate to="/offer149" replace />} />
        <Route path="/Pricing" element={<Navigate to="/pricing" replace />} />
        <Route path="/Book" element={<Navigate to="/book" replace />} />
        <Route path="/BeautySalons" element={<Navigate to="/beautysalons" replace />} />
        <Route path="/Retail" element={<Navigate to="/retail" replace />} />
        <Route path="/Blog" element={<Navigate to="/blog" replace />} />
        <Route path="/Indigenous" element={<Navigate to="/indigenous" replace />} />
        <Route path="/WomenEntrepreneurs" element={<Navigate to="/womenentrepreneurs" replace />} />
        <Route path="/ServiceBookkeeping" element={<Navigate to="/servicebookkeeping" replace />} />
        <Route path="/ServicePayroll" element={<Navigate to="/servicepayroll" replace />} />
        <Route path="/ServiceTax" element={<Navigate to="/servicetax" replace />} />
        <Route path="/ServiceGST" element={<Navigate to="/servicegst" replace />} />

        <Route element={<SiteLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/addons" element={<AddOns />} />
          <Route path="/gyms" element={<Gyms />} />
          <Route path="/automotive" element={<Automotive />} />
          <Route path="/contractors" element={<Contractors />} />
          <Route path="/construction" element={<Construction />} />
          <Route path="/testimonials" element={<Testimonials />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/restaurants" element={<Restaurants />} />
          <Route path="/incorporation" element={<Incorporation />} />
          <Route path="/onetimeservices" element={<OneTimeServices />} />
          <Route path="/carehomes" element={<CareHomes />} />
          <Route path="/offer149" element={<Offer149 />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/book" element={<Book />} />
          <Route path="/beautysalons" element={<BeautySalons />} />
          <Route path="/retail" element={<Retail />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/indigenous" element={<Indigenous />} />
          <Route path="/womenentrepreneurs" element={<WomenEntrepreneurs />} />
          <Route path="/servicebookkeeping" element={<ServiceBookkeeping />} />
          <Route path="/servicepayroll" element={<ServicePayroll />} />
          <Route path="/servicetax" element={<ServiceTax />} />
          <Route path="/servicegst" element={<ServiceGST />} />
        </Route>
        <Route path="/AdminDashboard" element={<AdminDashboard />} />
        <Route path="/AgentChat" element={<AgentChat />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
