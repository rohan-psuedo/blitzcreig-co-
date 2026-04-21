import { ParallaxComponent } from '@/components/ui/parallax-scrolling';

export default function ParallaxDemo() {
  return (
    <>
      <ParallaxComponent />
      <div className="osmo-credits text-center py-4 bg-black text-white/50 text-sm">
        <p className="osmo-credits__p">
          Resource by <a target="_blank" rel="noreferrer" href="https://www.osmo.supply/" className="underline hover:text-white transition-colors">Osmo</a>
        </p>
      </div>
    </>
  );
}
