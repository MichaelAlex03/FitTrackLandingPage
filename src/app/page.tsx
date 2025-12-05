import AI from "@/components/AI";
import Design from "@/components/Design";
import Download from "@/components/Download";
import Features from "@/components/Features";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Landing from "@/components/Landing";
import ProMembership from "@/components/ProMembership";
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0A0E1A]">
      <Header />
      <main>
        <Landing />
        <Features />
        <Design />
        <AI />
        <ProMembership />
        <Download />
        <Features />
      </main>
      <Footer />
    </div>
  );
}
