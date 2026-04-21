import { Play, Subtitles } from "lucide-react";
import { useRef, useState } from "react";

type Video = {
  title: string;
  desc: string;
  caption: string;
  src: string;
  poster?: string;
};

const videos: Video[] = [
  {
    title: "ตัวอย่างห้องเรียนจริง",
    desc: "นักเรียน ป.2 ใช้ AR Cube เรียนรู้โครงสร้างโลก",
    caption: "คำบรรยายภาษาไทย (Thai captions)",
    // Placeholder source — replace with your own MP4 URL
    src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
  },
  {
    title: "การปะทุของภูเขาไฟ",
    desc: "นักเรียนสำรวจโมเดลภูเขาไฟ 3 มิติผ่าน Marker",
    caption: "คำบรรยายภาษาไทย (Thai captions)",
    src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
  },
  {
    title: "Flash Cards ภาษาไทย",
    desc: "บัตรคำ AR แสดงภาพและเสียงประกอบ",
    caption: "คำบรรยายภาษาไทย (Thai captions)",
    src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
  },
];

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
          poster={video.poster}
          controls={playing}
          playsInline
          preload="metadata"
          onPause={() => setPlaying(false)}
          className="absolute inset-0 h-full w-full object-cover bg-foreground/80"
        >
          {/* Thai captions placeholder — drop a .vtt file here when available */}
          {/* <track kind="captions" srcLang="th" label="ไทย" src="/captions/video-1-th.vtt" default /> */}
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
            <span className="absolute bottom-3 left-3 right-3 flex items-center gap-1.5 text-xs font-medium text-white/95 bg-foreground/40 backdrop-blur px-2.5 py-1 rounded-full w-fit">
              <Subtitles className="h-3.5 w-3.5" />
              {video.caption}
            </span>
          </button>
        )}
      </div>
      <h3 className="mt-4 font-bold text-lg">{video.title}</h3>
      <p className="text-sm text-muted-foreground mt-1">{video.desc}</p>
    </div>
  );
};

const Demo = () => (
  <section id="demo" className="py-20 lg:py-28 bg-gradient-soft">
    <div className="container">
      <div className="max-w-3xl mx-auto text-center mb-14">
        <p className="text-sm font-semibold text-primary uppercase tracking-wider">ตัวอย่างการใช้งาน</p>
        <h2 className="mt-3 text-3xl lg:text-5xl font-bold">ทดลอง AR ผ่านวิดีโอ</h2>
        <p className="mt-5 text-lg text-muted-foreground">
          ดูตัวอย่างการสแกน การโต้ตอบ และการใช้งานในห้องเรียนจริง — พร้อมรองรับคำบรรยายภาษาไทย
        </p>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {videos.map((v, i) => (
          <VideoCard key={i} video={v} index={i} />
        ))}
      </div>
      <p className="text-center text-xs text-muted-foreground mt-8">
        * ใช้วิดีโอตัวอย่างชั่วคราว สามารถแทนที่ด้วยไฟล์จริง และเพิ่มไฟล์คำบรรยาย <code className="px-1 rounded bg-muted">.vtt</code> ภาษาไทยได้ภายหลัง
      </p>
    </div>
  </section>
);

export default Demo;
