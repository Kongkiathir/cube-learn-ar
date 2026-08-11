import { Suspense, useMemo } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment, Float, ContactShadows, Html, useProgress } from "@react-three/drei";
import { X, ExternalLink, Boxes, User, Mountain, Package } from "lucide-react";
import { Button } from "@/components/ui/button";

type ItemType = "ตัวละคร" | "ฉาก" | "วัตถุประกอบฉาก";

function normalizeType(t: string): ItemType {
  if (t === "ตัวละคร" || t === "ฉาก" || t === "วัตถุประกอบฉาก") return t;
  return "วัตถุประกอบฉาก";
}

interface ModelPreviewProps {
  open: boolean;
  onClose: () => void;
  type: string;
  title: string;
  url: string | null;
}

/** A simple stylized character placeholder (ตัวละคร). */
function CharacterModel() {
  return (
    <group>
      {/* head */}
      <mesh position={[0, 1.35, 0]} castShadow>
        <sphereGeometry args={[0.42, 48, 48]} />
        <meshStandardMaterial color="#f9a8d4" roughness={0.4} />
      </mesh>
      {/* eyes */}
      <mesh position={[-0.15, 1.4, 0.36]}>
        <sphereGeometry args={[0.06, 24, 24]} />
        <meshStandardMaterial color="#1e293b" />
      </mesh>
      <mesh position={[0.15, 1.4, 0.36]}>
        <sphereGeometry args={[0.06, 24, 24]} />
        <meshStandardMaterial color="#1e293b" />
      </mesh>
      {/* body */}
      <mesh position={[0, 0.55, 0]} castShadow>
        <capsuleGeometry args={[0.34, 0.6, 16, 32]} />
        <meshStandardMaterial color="#ec4899" roughness={0.5} />
      </mesh>
      {/* arms */}
      <mesh position={[-0.46, 0.55, 0]} rotation={[0, 0, 0.4]} castShadow>
        <capsuleGeometry args={[0.11, 0.5, 12, 24]} />
        <meshStandardMaterial color="#f472b6" roughness={0.5} />
      </mesh>
      <mesh position={[0.46, 0.55, 0]} rotation={[0, 0, -0.4]} castShadow>
        <capsuleGeometry args={[0.11, 0.5, 12, 24]} />
        <meshStandardMaterial color="#f472b6" roughness={0.5} />
      </mesh>
      {/* legs */}
      <mesh position={[-0.18, -0.1, 0]} castShadow>
        <capsuleGeometry args={[0.13, 0.4, 12, 24]} />
        <meshStandardMaterial color="#be185d" roughness={0.5} />
      </mesh>
      <mesh position={[0.18, -0.1, 0]} castShadow>
        <capsuleGeometry args={[0.13, 0.4, 12, 24]} />
        <meshStandardMaterial color="#be185d" roughness={0.5} />
      </mesh>
    </group>
  );
}

/** A simple stylized scene/stage placeholder (ฉาก). */
function SceneModel() {
  return (
    <group>
      {/* ground stage */}
      <mesh position={[0, -0.5, 0]} receiveShadow>
        <boxGeometry args={[2.6, 0.18, 2.6]} />
        <meshStandardMaterial color="#fbcfe8" roughness={0.7} />
      </mesh>
      {/* backdrop */}
      <mesh position={[0, 0.7, -1.2]} receiveShadow>
        <boxGeometry args={[2.6, 2.4, 0.12]} />
        <meshStandardMaterial color="#fce7f3" roughness={0.8} />
      </mesh>
      {/* hills */}
      <mesh position={[-0.7, -0.05, -0.2]} castShadow>
        <coneGeometry args={[0.7, 1.1, 32]} />
        <meshStandardMaterial color="#86efac" roughness={0.7} />
      </mesh>
      <mesh position={[0.7, -0.05, -0.1]} castShadow>
        <coneGeometry args={[0.55, 0.85, 32]} />
        <meshStandardMaterial color="#4ade80" roughness={0.7} />
      </mesh>
      {/* sun */}
      <mesh position={[0.85, 1.2, -1]} castShadow>
        <sphereGeometry args={[0.32, 32, 32]} />
        <meshStandardMaterial color="#fcd34d" emissive="#fbbf24" emissiveIntensity={0.4} roughness={0.3} />
      </mesh>
      {/* tree trunk */}
      <mesh position={[-0.95, 0.05, 0.5]} castShadow>
        <cylinderGeometry args={[0.08, 0.1, 0.7, 16]} />
        <meshStandardMaterial color="#a16207" roughness={0.8} />
      </mesh>
      {/* tree leaves */}
      <mesh position={[-0.95, 0.6, 0.5]} castShadow>
        <sphereGeometry args={[0.32, 24, 24]} />
        <meshStandardMaterial color="#22c55e" roughness={0.7} />
      </mesh>
    </group>
  );
}

/** A simple stylized prop/object placeholder (วัตถุประกอบฉาก). */
function PropModel() {
  return (
    <group>
      {/* a gift box / generic object */}
      <mesh position={[0, 0, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.1, 1.1, 1.1]} />
        <meshStandardMaterial color="#f472b6" roughness={0.45} />
      </mesh>
      {/* ribbon vertical */}
      <mesh position={[0, 0, 0]} castShadow>
        <boxGeometry args={[0.16, 1.12, 1.12]} />
        <meshStandardMaterial color="#fce7f3" roughness={0.4} />
      </mesh>
      {/* ribbon horizontal */}
      <mesh position={[0, 0, 0]} castShadow>
        <boxGeometry args={[1.12, 0.16, 1.12]} />
        <meshStandardMaterial color="#fce7f3" roughness={0.4} />
      </mesh>
      {/* bow knot */}
      <mesh position={[0, 0.72, 0]} castShadow>
        <torusGeometry args={[0.18, 0.09, 16, 32]} />
        <meshStandardMaterial color="#ec4899" roughness={0.4} />
      </mesh>
      {/* floating sparkle spheres */}
      <mesh position={[0.7, 0.8, 0.3]}>
        <sphereGeometry args={[0.08, 16, 16]} />
        <meshStandardMaterial color="#fcd34d" emissive="#fbbf24" emissiveIntensity={0.5} />
      </mesh>
      <mesh position={[-0.75, 0.6, -0.2]}>
        <sphereGeometry args={[0.06, 16, 16]} />
        <meshStandardMaterial color="#fcd34d" emissive="#fbbf24" emissiveIntensity={0.5} />
      </mesh>
    </group>
  );
}

function ModelByType({ type }: { type: ItemType }) {
  if (type === "ตัวละคร") return <CharacterModel />;
  if (type === "ฉาก") return <SceneModel />;
  return <PropModel />;
}

function Loader() {
  const { progress } = useProgress();
  return (
    <Html center>
      <span className="text-sm text-muted-foreground">กำลังโหลด {progress.toFixed(0)}%</span>
    </Html>
  );
}

const typeMeta: Record<ItemType, { icon: typeof User; color: string }> = {
  "ตัวละคร": { icon: User, color: "text-pink-500" },
  "ฉาก": { icon: Mountain, color: "text-emerald-500" },
  "วัตถุประกอบฉาก": { icon: Package, color: "text-rose-500" },
};

export const ModelPreview = ({ open, onClose, type, title, url }: ModelPreviewProps) => {
  const itemType = normalizeType(type);
  const meta = typeMeta[itemType] ?? typeMeta["วัตถุประกอบฉาก"];
  const Icon = meta.icon;

  const scene = useMemo(() => {
    if (itemType === "ตัวละคร") return <Float speed={2} rotationIntensity={0.4} floatIntensity={0.6}><CharacterModel /></Float>;
    if (itemType === "ฉาก") return <SceneModel />;
    return <Float speed={2.5} rotationIntensity={0.8} floatIntensity={0.8}><PropModel /></Float>;
  }, [itemType]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      {/* dialog */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`พรีวิวโมเดล 3 มิติ ${title}`}
        className="relative w-full max-w-2xl rounded-2xl bg-card border border-border shadow-2xl overflow-hidden"
      >
        {/* header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-border">
          <div className="flex items-center gap-2 min-w-0">
            <Icon className={`h-5 w-5 shrink-0 ${meta.color}`} />
            <h3 className="font-semibold truncate">{title}</h3>
            <Badge color>{itemType}</Badge>
          </div>
          <button
            onClick={onClose}
            aria-label="ปิดพรีวิว"
            className="rounded-full p-1.5 hover:bg-muted transition-colors shrink-0"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* 3D canvas */}
        <div className="relative h-[380px] sm:h-[440px] bg-gradient-to-b from-pink-50 to-white">
          <Canvas
            shadows
            camera={{ position: [3, 2, 4.5], fov: 45 }}
            dpr={[1, 2]}
          >
            <ambientLight intensity={0.6} />
            <directionalLight
              position={[5, 6, 4]}
              intensity={1.1}
              castShadow
              shadow-mapSize-width={1024}
              shadow-mapSize-height={1024}
            />
            <Suspense fallback={<Loader />}>{scene}</Suspense>
            <ContactShadows position={[0, -1.1, 0]} opacity={0.4} scale={8} blur={2.4} far={4} />
            <Environment preset="city" />
            <OrbitControls
              enablePan={false}
              minDistance={3}
              maxDistance={9}
              autoRotate
              autoRotateSpeed={1.2}
            />
          </Canvas>
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 text-xs text-muted-foreground bg-white/70 rounded-full px-3 py-1 pointer-events-none">
            ลากเพื่อหมุน · หมุนล้อเพื่อซูม
          </div>
        </div>

        {/* footer */}
        <div className="flex items-center justify-between gap-3 px-5 py-4 border-t border-border bg-muted/30">
          <p className="text-xs text-muted-foreground">
            * เป็นโมเดลตัวอย่างสำหรับพรีวิว ไม่ใช่ไฟล์โมเดลจริง
          </p>
          {url ? (
            <Button asChild size="sm">
              <a href={url} target="_blank" rel="noopener noreferrer">
                เปิดไฟล์จริง <ExternalLink className="h-4 w-4 ml-1.5" />
              </a>
            </Button>
          ) : (
            <span className="text-xs text-muted-foreground">ยังไม่มีไฟล์แนบ</span>
          )}
        </div>
      </div>
    </div>
  );
};

/** Lightweight badge used inside the preview header. */
const Badge = ({ children, color }: { children: React.ReactNode; color?: boolean }) => (
  <span className="inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full bg-primary/10 text-primary whitespace-nowrap">
    {children}
  </span>
);

export default ModelPreview;
