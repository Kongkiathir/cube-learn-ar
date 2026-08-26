import { Play, Subtitles } from "lucide-react";
import { useRef, useState } from "react";
import { useSection } from "@/hooks/useSiteContent";

type Video = {
  title: string;
  desc: string;
  caption: string;
  src: string;
};

const VideoCard = ({ video, index }: { video: Video; index: number }) => {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  const handlePlay = () => {
    const v = ref.current;
    if (!v) return;
    v.play();
    setPlaying(true);
  };

  return (
    <div className="group">
      <div className="relative aspect-video rounded-2xl overflow-hidden bg-gradient-hero shadow-soft group-hover:shadow-elegant transition-smooth">
        <video
          ref={ref}
          src={video.src}
          controls={playing}
          playsInline
          preload="metadata"
          onPause={() => setPlaying(false)}
          className="absolute inset-0 h-full w-full object-cover bg-foreground/80"
        >
          Sorry, your browser does not support embedded videos.
        </video>

        {!playing && (
          <button
            onClick={handlePlay}
            aria-label={`เล่นวิดีโอ ${video.title}`}
            className="absolute inset-0 grid place-items-center bg-foreground/30 hover:bg-foreground/15 transition-smooth cursor-pointer"
          >
            <span className="h-16 w-16 rounded-full bg-white/95 grid place-items-center shadow-elegant group-hover:scale-110 transition-smooth">
              <Play className="h-7 w-7 text-primary fill-primary ml-1" />
            </span>
            <span className="absolute top-3 left-3 text-xs font-semibold bg-white/90 text-primary px-2.5 py-1 rounded-full">
              วิดีโอ {index + 1}
            </span>
            {video.caption && (
              <span className="absolute bottom-3 left-3 right-3 flex items-center gap-1.5 text-xs font-medium text-white/95 bg-foreground/40 backdrop-blur px-2.5 py-1 rounded-full w-fit">
                <Subtitles className="h-3.5 w-3.5" />
                {video.caption}
              </span>
            )}
          </button>
        )}
      </div>
      <h3 className="mt-4 font-bold text-lg">{video.title}</h3>
      <p className="text-sm text-muted-foreground mt-1">{video.desc}</p>
    </div>
  );
};

const Demo = () => {
  const c = useSection("demo");
  return (
    <section id="demo" className="py-20 lg:py-28 bg-gradient-soft">
      <div className="container">
        <div className="max-w-3xl mx-auto text-center mb-14">
          <p className="text-sm font-semibold text-primary uppercase tracking-wider">{c.eyebrow}</p>
          <h2 className="mt-3 text-3xl lg:text-5xl font-bold">{c.title}</h2>
          <p className="mt-5 text-lg text-muted-foreground">{c.subtitle}</p>
        </div>
        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {c.videos.map((v, i) => (
            <VideoCard key={i} video={v} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Demo;
