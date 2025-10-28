import DownloadGuideDialog from "@/components/download-guide-dialog";
import { HeroSection } from "@/components/Hero";
import Navbar from "@/components/navbar";

export default function Home() {
  return (
    <div className="h-screen px-2.5">
      <Navbar />
      <HeroSection />
      <DownloadGuideDialog />
    </div>
  );
}
