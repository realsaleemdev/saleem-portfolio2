/*
SIMONE-INSPIRED — BACKDROP
- Uses advanced abstract background + user portrait as hero background
- Adds overlays + subtle particle drift
*/

import advancedBg from "@/assets/advanced-bg.jpeg";
import profileBg from "@/assets/profile-bg.jpeg";
import Particles from "@/components/Particles";
import { cn } from "@/lib/utils";

export default function Backdrop({ className }: { className?: string }) {
  return (
    <div className={cn("pointer-events-none fixed inset-0 -z-10", className)} aria-hidden>
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage: `url(${advancedBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      {/* portrait layer: extra dark + blurred so it's background-safe */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `linear-gradient(90deg, rgba(0,0,0,.82) 0%, rgba(0,0,0,.62) 55%, rgba(0,0,0,.5) 100%), url(${profileBg})`,
          backgroundSize: "cover",
          backgroundPosition: "70% 20%",
          filter: "saturate(0.9) contrast(1.06)",
          opacity: 0.85,
        }}
      />

      <Particles className="absolute inset-0 opacity-55" />
      <div className="noise vignette" />
    </div>
  );
}
