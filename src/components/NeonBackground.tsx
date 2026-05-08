/*
NEON GLASS / PREMIUM NIGHT — BACKGROUND
- Fixed atmospheric background layers
- Uses generated mesh image + gradients + particles canvas
*/

import heroMesh from "@/assets/neon-mesh-hero.jpeg";
import { cn } from "@/lib/utils";
import Particles from "@/components/Particles";

export default function NeonBackground({ className }: { className?: string }) {
  return (
    <div className={cn("pointer-events-none fixed inset-0 -z-10", className)} aria-hidden>
      <div className="absolute inset-0 bg-hero" />
      <div
        className="absolute inset-0 opacity-35 mix-blend-screen"
        style={{
          backgroundImage: `url(${heroMesh})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <Particles className="absolute inset-0 opacity-70" />
      <div className="grain vignette" />
    </div>
  );
}
