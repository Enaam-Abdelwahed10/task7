import ReelItem from "./ReelItem";

const videoNames = [
  "video1.mp4.mp4", "video2.mp4.mp4", "video3.mp4", "video4.mp4", "video5.mp4",
  "video6.mp4", "video7.mp4", "video8.mp4", "video9.mp4", "video10.mp4",
];

const getVideoUrl = (name) =>
  new URL(`../../assets/videos/${name}`, import.meta.url).href;

export default function ReelsFeed() {
  return (
    <div className="h-screen overflow-y-scroll snap-y snap-mandatory bg-black">
      {videoNames.map((name) => (
        <ReelItem key={name} src={getVideoUrl(name)} />
      ))}
    </div>
  );
}