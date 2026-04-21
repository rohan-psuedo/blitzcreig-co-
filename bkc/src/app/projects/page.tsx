import StellarCardGallerySingle from "@/components/ui/3d-image-gallery";
import { AnimatedNavFramer } from "@/components/ui/animated-nav-framer";

export default function ProjectsPage() {
  return (
    <main className="w-full h-screen bg-black overflow-hidden m-0 p-0">
      <AnimatedNavFramer />
      <StellarCardGallerySingle />
    </main>
  );
}
