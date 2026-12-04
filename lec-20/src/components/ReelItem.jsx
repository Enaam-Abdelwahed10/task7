import { useEffect, useRef, useState } from "react";
import { Play, Pause, Volume2, VolumeX } from "lucide-react";

export default function ReelItem({ src }) {
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true); 
  useEffect(() => {
    const video = videoRef.current;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
          video.currentTime = 0;
        }
      },
      { threshold: 0.6 } 
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  const togglePlay = () => {
    const video = videoRef.current;
    if(!video)
        return;
    if(video.paused){
        video.play().catch(()=>{});
    }else{
        video.pause();
    }
    
  };

  const skip = (seconds) => {
    const video = videoRef.current;
    if(!video || !Number.isFinite(video.duration))
        return;
    video.currentTime = Math.min(
      Math.max(video.currentTime + seconds, 0),
      video.duration
    );
  };

  const btn =
    "w-10 h-10 flex items-center justify-center rounded-full bg-black/50 text-white text-sm hover:bg-black/70";

  return (
    <div className="h-screen snap-start flex justify-center bg-black">
      <div className="relative h-full aspect-[9/16] max-w-full">
       <video
  ref={videoRef}
  src={`${src}#t=0.1`}
  className="h-full w-full object-cover"
  loop
  playsInline
  muted={muted}
  preload="auto"
  onPlay={() => setPlaying(true)}
  onPause={() => setPlaying(false)}
  onClick={togglePlay}
  onError={() => console.log("Video error:", src)}
/>

        <div className="absolute top-4 right-4 flex flex-col gap-2 z-10">
          <button className={btn} onClick={togglePlay}>
            {playing ? <Pause size={20} /> : <Play size={20} />}
          </button>
          <button className={btn} onClick={() => setMuted((m) => !m)}>
            {muted ? <VolumeX size={20} /> : <Volume2 size={20} />}
          </button>
          <button className={btn} onClick={() => skip(2)}>+2s</button>
          <button className={btn} onClick={() => skip(-2)}>-2s</button>
        </div>
      </div>
    </div>
  );
}