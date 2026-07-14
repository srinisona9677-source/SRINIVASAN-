import React, { useEffect } from "react";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Process from "@/components/sections/Process";
import Work from "@/components/sections/Work";
import Toolkit from "@/components/sections/Toolkit";
import Practice from "@/components/sections/Practice";
import Behance from "@/components/sections/Behance";
import Contact from "@/components/sections/Contact";

export default function Home() {
  useEffect(() => {
    document.title = "Srinivasan S. — UI/UX Designer · Portfolio 2026";
  }, []);

  return (
    <main data-testid="home-page">
      <Hero />
      <Work />
      <About />
      <Process />
      <Toolkit />
      <Practice />
      <Behance />
      <Contact />
    </main>
  );
}
