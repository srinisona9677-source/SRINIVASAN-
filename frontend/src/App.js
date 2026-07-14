import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "@/pages/Home";
import CaseStudy from "@/pages/CaseStudy";
import TopBar from "@/components/TopBar";
import SideRails from "@/components/SideRails";
import Footer from "@/components/Footer";

function App() {
  return (
    <div className="App min-h-screen">
      <BrowserRouter>
        <TopBar />
        <SideRails />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/case/:slug" element={<CaseStudy />} />
          <Route path="*" element={<Home />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </div>
  );
}

export default App;
