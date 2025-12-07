import React from "react";
import Navbar from "../components/navbar";
import Hero from "../components/hero";
import LatestBlogs from "../components/latestBlogs";
import Section from "../components/section";
import ClientLoveSection from "../components/ClientLoveSection";
import FashionServices from "../components/FashionServices";
import FashionSection from "../components/FashionSection";
import Footer from "../components/footer";
export default function HomeScreen() {
  return (
    <>
      <Navbar />
      <Hero />
      <LatestBlogs />
      <Section />
      <FashionServices />
      <ClientLoveSection />
      <FashionSection />
      <Footer />
    </>
  );
}
