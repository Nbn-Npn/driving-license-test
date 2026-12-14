import { AlertTriangle, ArrowLeft, ChevronRight, Flag, Play, RotateCcw } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { HAZARD_CLIPS } from '../data/hazardClips';
import { useAppStore } from '../store/useAppStore';
import type { ActiveRoute } from '../types/app';
import { VideoClapper3D } from '../components/ui/Icons3D';

export function HazardListScreen({
  onBack,
  onNavigate,
}: {
  onBack: () => void;
  onNavigate: (route: ActiveRoute) => void;
}) {
  const { state, country } = useAppStore();

  return (
    <div className="px-4 pb-10">
      <div className="pt-2 pb-4 flex items-center justify-between">
        <button
          type="button"
          onClick={onBack}
          className="w-10 h-10 rounded-full bg-white gw-shadow-card flex items-center justify-center text-[#1A1918] active:scale-95 transition-transform cursor-pointer"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="text-[18px] font-extrabold text-[#1A1918]">Hazard Clips</h1>
        <span className="text-[12px] font-bold text-[#0F503C]">{country.flag} Simulator</span>
      </div>

      <div className="bg-white rounded-[22px] p-4 gw-shadow-card flex items-center gap-3.5 mb-4">
        <VideoClapper3D className="w-14 h-14 shrink-0" />
        <div>
          <h2 className="text-[15.5px] font-extrabold text-[#1A1918]">
            Official 5-Point Hazard Scoring
          </h2>
          <p className="text-[12.5px] text-[#6E6D6B] mt-0.5 leading-snug">
            Tap the screen as soon as a developing hazard forces you to change speed or direction. Rapid spamming triggers anti-cheat!
          </p>
        </div>
      </div>

      <div className="space-y-3">
        {HAZARD_CLIPS.map((clip) => {
          const best = state.hazardScores[clip.id];
          return (
            <button
              key={clip.id}
              type="button"
              onClick={() => onNavigate({ name: 'hazard-player', clipId: clip.id })}
              className="w-full bg-white rounded-[20px] p-4 gw-shadow-card flex items-center justify-between gap-3 text-left active:scale-[0.985] transition-transform cursor-pointer"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-[#ECEBE9] text-[#1A1918]">
                    {clip.difficulty}
                  </span>
                  {best !== undefined && (
                    <span className="text-[11px] font-extrabold px-2 py-0.5 rounded-full bg-[#E8F3EE] text-[#0F503C] tabular-nums">
                      Best: {best}/5
                    </span>
                  )}
                </div>
                <h3 className="mt-1.5 text-[16px] font-extrabold text-[#1A1918]">{clip.title}</h3>
                <p className="text-[12.5px] text-[#6E6D6B]">{clip.locationLabel}</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-[#1A1918] text-white flex items-center justify-center shrink-0">
                <ChevronRight className="w-5 h-5" />
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function HazardPlayerScreen({
  clipId,
  onBack,
}: {
  clipId: string;
  onBack: () => void;
}) {
  const { recordHazardScore, showToast } = useAppStore();
  const clip = HAZARD_CLIPS.find((c) => c.id === clipId) ?? HAZARD_CLIPS[0];

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [phase, setPhase] = useState<'ready' | 'playing' | 'debrief'>('ready');
  const [elapsed, setElapsed] = useState(0);
  const [flags, setFlags] = useState<number[]>([]);
  const [spamBlocked, setSpamBlocked] = useState(false);
  const [useVideo, setUseVideo] = useState(Boolean(clip.videoUrl));

  // Sync HTML5 video playback with phase
  useEffect(() => {
    const vid = videoRef.current;
    if (!vid || !useVideo) return;
    if (phase === 'playing') {
      vid.currentTime = 0;
      void vid.play().catch(() => setUseVideo(false));
    } else {
      vid.pause();
    }
  }, [phase, useVideo]);

  // Animation loop
  useEffect(() => {
    if (phase !== 'playing') return;
    let rafId = 0;
    const start = performance.now();

    const frame = (now: number) => {
      const sec = (now - start) / 1000;
      if (sec >= clip.durationSec) {
        setElapsed(clip.durationSec);
        setPhase('debrief');
        return;
      }
      setElapsed(sec);
      rafId = requestAnimationFrame(frame);
    };

    rafId = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(rafId);
  }, [phase, clip.durationSec]);

  // Draw road scene onto canvas whenever elapsed updates
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;

    // Sky
    ctx.fillStyle =
      clip.weather === 'dusk' ? '#233044' : clip.weather === 'rain' ? '#64748B' : '#CFE6E0';
    ctx.fillRect(0, 0, w, h * 0.45);

    // Horizon / Pavements
    ctx.fillStyle = clip.weather === 'dusk' ? '#364152' : '#CBD5CE';
    ctx.fillRect(0, h * 0.45, w, h * 0.55);

    // Road trapezoid
    ctx.fillStyle = '#2D2C2A';
    ctx.beginPath();
    ctx.moveTo(w * 0.42, h * 0.45);
    ctx.lineTo(w * 0.58, h * 0.45);
    ctx.lineTo(w * 0.96, h);
    ctx.lineTo(w * 0.04, h);
    ctx.closePath();
    ctx.fill();

    // Animated dashed centre line
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 3;
    const dashOffset = (elapsed * 90) % 40;
    ctx.setLineDash([18, 22]);
    ctx.lineDashOffset = -dashOffset;
    ctx.beginPath();
    ctx.moveTo(w * 0.5, h * 0.46);
    ctx.lineTo(w * 0.5, h);
    ctx.stroke();
    ctx.setLineDash([]);

    // Zebra crossing if crossing clip
    if (clip.roadType === 'crossing') {
      ctx.fillStyle = '#FFFFFF';
      for (let i = 0; i < 6; i++) {
        ctx.fillRect(w * (0.28 + i * 0.08), h * 0.65, w * 0.045, 16);
      }
    }

    // Rain streaks
    if (clip.weather === 'rain') {
      ctx.strokeStyle = 'rgba(255,255,255,0.35)';
      ctx.lineWidth = 1.5;
      for (let i = 0; i < 24; i++) {
        const rx = ((i * 37 + elapsed * 140) % w);
        const ry = ((i * 53 + elapsed * 240) % h);
        ctx.beginPath();
        ctx.moveTo(rx, ry);
        ctx.lineTo(rx - 4, ry + 14);
        ctx.stroke();
      }
    }

    // Entities
    for (const ent of clip.entities) {
      if (elapsed < ent.appearAt) continue;
      const windowDur = Math.max(0.5, clip.durationSec - ent.appearAt);
      const t = Math.min(1, (elapsed - ent.appearAt) / (windowDur * 0.72));
      const ex = (ent.startX + (ent.endX - ent.startX) * t) * w;
      const ey = (ent.startY + (ent.endY - ent.startY) * t) * h;

      if (ent.type === 'ball') {
        ctx.fillStyle = ent.color;
        ctx.beginPath();
        ctx.arc(ex, ey, 7, 0, Math.PI * 2);
        ctx.fill();
      } else if (ent.type === 'pedestrian') {
        ctx.fillStyle = ent.color;
        ctx.beginPath();
        ctx.arc(ex, ey - 14, 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillRect(ex - 6, ey - 6, 12, 18);
      } else if (ent.type === 'cyclist') {
        ctx.strokeStyle = ent.color;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(ex - 8, ey + 4, 6, 0, Math.PI * 2);
        ctx.arc(ex + 8, ey + 4, 6, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#0F503C';
        ctx.fillRect(ex - 5, ey - 10, 10, 12);
      } else {
        const bw = ent.type === 'van' ? 54 : 42;
        const bh = ent.type === 'van' ? 36 : 24;
        ctx.fillStyle = ent.color;
        ctx.fillRect(ex - bw / 2, ey - bh / 2, bw, bh);
        ctx.fillStyle = '#1A1918';
        ctx.fillRect(ex - bw / 2 + 5, ey - bh / 2 + 4, bw - 10, 8);
      }
    }

    // Dashboard hood overlay
    ctx.fillStyle = '#1A1918';
    ctx.beginPath();
    ctx.moveTo(0, h);
    ctx.quadraticCurveTo(w * 0.5, h * 0.87, w, h);
    ctx.closePath();
    ctx.fill();
  }, [elapsed, clip]);

  // Score calculation when entering debrief
  const computeScore = () => {
    if (spamBlocked) return 0;
    const hit = flags.find((t) => t >= clip.scoringStartSec && t <= clip.scoringEndSec);
    if (hit === undefined) return 0;
    const ratio = (hit - clip.scoringStartSec) / (clip.scoringEndSec - clip.scoringStartSec);
    return Math.max(1, Math.min(5, Math.ceil((1 - ratio) * 5)));
  };

  useEffect(() => {
    if (phase === 'debrief') {
      const score = computeScore();
      recordHazardScore(clip.id, score);
    }
  }, [phase]);

  const handleTapHazard = () => {
    if (phase !== 'playing') return;
    if (flags.length >= 6) {
      setSpamBlocked(true);
      showToast('Anti-cheat triggered: excessive clicking scores 0', 'danger');
      return;
    }
    setFlags((prev) => [...prev, Number(elapsed.toFixed(2))]);
  };

  const finalScore = computeScore();

  return (
    <div className="px-4 pb-8">
      <div className="pt-2 pb-4 flex items-center justify-between">
        <button
          type="button"
          onClick={onBack}
          className="w-10 h-10 rounded-full bg-white gw-shadow-card flex items-center justify-center text-[#1A1918] active:scale-95 transition-transform cursor-pointer"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div className="text-center">
          <h1 className="text-[16px] font-extrabold text-[#1A1918]">{clip.title}</h1>
          <p className="text-[11.5px] text-[#6E6D6B]">{clip.locationLabel}</p>
        </div>
        <div className="w-10" />
      </div>

      {/* Interactive Video / Canvas Viewport */}
      <div className="relative rounded-[22px] overflow-hidden gw-shadow-card bg-[#1A1918]">
        {useVideo && clip.videoUrl ? (
          <video
            ref={videoRef}
            src={clip.videoUrl}
            playsInline
            muted
            preload="metadata"
            onClick={handleTapHazard}
            onError={() => setUseVideo(false)}
            className="w-full h-[240px] object-cover block cursor-crosshair"
          />
        ) : (
          <canvas
            ref={canvasRef}
            width={390}
            height={240}
            onClick={handleTapHazard}
            className="w-full h-auto block cursor-crosshair"
          />
        )}

        {phase === 'ready' && (
          <div className="absolute inset-0 bg-[#1A1918]/65 backdrop-blur-[2px] flex flex-col items-center justify-center text-center p-5 text-white">
            <p className="text-[13.5px] font-medium max-w-[270px] mb-4">{clip.description}</p>
            <button
              type="button"
              onClick={() => {
                setFlags([]);
                setSpamBlocked(false);
                setElapsed(0);
                setPhase('playing');
              }}
              className="px-6 py-3 rounded-full bg-[#B8E94A] text-[#1A1918] text-[14.5px] font-extrabold inline-flex items-center gap-2 active:scale-95 transition-transform cursor-pointer"
            >
              <Play className="w-4 h-4 fill-current" />
              Start Clip ({clip.durationSec}s)
            </button>
            {clip.sourceCredit && (
              <p className="mt-2 text-[10.5px] text-white/70">{clip.sourceCredit}</p>
            )}
          </div>
        )}

        {phase === 'playing' && (
          <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
            <span className="px-2.5 py-1 rounded-full bg-black/60 text-white text-[11px] font-bold tabular-nums">
              {elapsed.toFixed(1)}s / {clip.durationSec}s
            </span>
            <span className="px-2.5 py-1 rounded-full bg-[#0F503C] text-white text-[11px] font-bold">
              Tap screen to flag hazard
            </span>
          </div>
        )}
      </div>

      {/* Timeline + Flag Markers */}
      <div className="mt-4 bg-white rounded-[20px] p-4 gw-shadow-card">
        <div className="flex items-center justify-between text-[12px] font-bold text-[#6E6D6B] mb-2">
          <span>Hazard Timeline</span>
          <span className="tabular-nums">{flags.length} flag(s) placed</span>
        </div>

        <div className="relative h-3 rounded-full bg-[#ECEBE9]">
          {/* Optimal scoring window revealed in debrief */}
          {phase === 'debrief' && (
            <div
              className="absolute top-0 bottom-0 rounded-full bg-[#0F503C]/30"
              style={{
                left: `${(clip.scoringStartSec / clip.durationSec) * 100}%`,
                width: `${((clip.scoringEndSec - clip.scoringStartSec) / clip.durationSec) * 100}%`,
              }}
            />
          )}

          {/* Playhead */}
          <div
            className="h-full rounded-full bg-[#0F503C]"
            style={{ width: `${(elapsed / clip.durationSec) * 100}%` }}
          />

          {/* Red flags */}
          {flags.map((f, idx) => (
            <div
              key={idx}
              className="absolute -top-2 w-4 h-4 -ml-2 rounded-full bg-[#DC2626] border-2 border-white flex items-center justify-center shadow-xs"
              style={{ left: `${(f / clip.durationSec) * 100}%` }}
            >
              <Flag className="w-2 h-2 text-white" />
            </div>
          ))}
        </div>

        {phase === 'playing' && (
          <button
            type="button"
            onClick={handleTapHazard}
            className="mt-4 w-full py-3.5 rounded-full bg-[#DC2626] text-white text-[15px] font-extrabold active:scale-[0.98] transition-transform cursor-pointer"
          >
            Tap — Spot Developing Hazard!
          </button>
        )}
      </div>

      {/* Debrief Card */}
      {phase === 'debrief' && (
        <div className="mt-4 bg-white rounded-[22px] p-5 gw-shadow-card space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#0F503C]">
                Clip Score
              </span>
              <h2 className="text-[28px] font-extrabold text-[#1A1918] tabular-nums">
                {finalScore} / 5 Points
              </h2>
            </div>
            {spamBlocked && (
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#FDECEC] text-[#DC2626] text-[12px] font-bold">
                <AlertTriangle className="w-3.5 h-3.5" /> Anti-Cheat
              </span>
            )}
          </div>

          <p className="text-[13.5px] text-[#6E6D6B] leading-relaxed">{clip.hazardSummary}</p>

          <button
            type="button"
            onClick={() => {
              setFlags([]);
              setSpamBlocked(false);
              setElapsed(0);
              setPhase('playing');
            }}
            className="w-full py-3.5 rounded-full bg-[#1A1918] text-white text-[14.5px] font-bold inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            Replay Clip
          </button>
        </div>
      )}
    </div>
  );
}
