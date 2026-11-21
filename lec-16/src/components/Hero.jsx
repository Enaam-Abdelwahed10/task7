import { useState } from "react";
import { LuStepForward } from "react-icons/lu";
const VIDEO_ID ="7tJT_S2m9Q8";

export default function Hero() {
  const [playing, setPlaying] = useState(false);

  return (
    <section id="home" className="mx-auto max-w-4xl p-6 text-center">
      <h1 className="mb-6 text-3xl font-bold md:text-5xl">أهلاً فيك بموقعنا</h1>

      <div className="relative aspect-video overflow-hidden rounded-xl bg-black">
        {playing ? (
          <iframe
            className="absolute inset-0 h-full w-full"
            src={`https://www.youtube.com/embed/${VIDEO_ID}?autoplay=1`}
            title="YouTube video"
            allow="autoplay; encrypted-media; fullscreen"
            allowFullScreen
          />
        ) : (
          <button
            onClick={() => setPlaying(true)}
            className="group absolute inset-0 w-full"
            aria-label="play video"
          >
            <img
              src={`https://img.youtube.com/vi/${VIDEO_ID}/maxresdefault.jpg`}
              alt="video thumbnail"
              className="h-full w-full object-cover"
            />
            <span className="absolute inset-0 flex items-center justify-center text-6xl text-white drop-shadow group-hover:scale-110 transition-transform">
              <LuStepForward size={50} />
            </span>
          </button>
        )}
      </div>
    </section>
  );
}