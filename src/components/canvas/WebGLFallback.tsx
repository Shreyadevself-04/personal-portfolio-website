import { GemIcon } from "@/components/ui/GemIcon";

/** Pure CSS/SVG stand-in for the 3D gem: mobile, low-power GPU, Save-Data, or WebGL failure. */
export function WebGLFallback({ paused }: { paused: boolean }) {
  return (
    <div className="absolute top-[52%] left-1/2 -translate-x-1/2 -translate-y-1/2 xl:left-[79%]">
      <div
        aria-hidden="true"
        className="absolute -inset-16 rounded-full bg-[radial-gradient(circle,rgb(184_169_255/0.45),rgb(30_64_255/0.12)_45%,transparent_70%)] blur-2xl"
      />
      <div className="drift relative [perspective:800px]" style={{ animationPlayState: paused ? "paused" : "running" }}>
        <GemIcon
          className="gem-spin h-56 w-56 md:h-72 md:w-72"
          style={{ animationDuration: "28s", animationPlayState: paused ? "paused" : "running" }}
        />
      </div>
    </div>
  );
}
