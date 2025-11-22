"use client";

import {
  animate,
  motion,
  useMotionValue,
  useMotionValueEvent
} from "framer-motion";
import { interpolate as interpolatePath } from "flubber";
import { useEffect, useMemo, useState } from "react";

const CANON_PATH =
  "M14.32 118.56C6.88 105.36 4 88.48 4 72.48 4 34.88 29.6 8 70.72 8c27.36 0 49.44 12 61.12 31.2l-34.56 21.6C92 50.08 82.24 44.16 71.52 44.16c-18.08 0-28.48 13.28-28.48 28.32 0 7.36 1.92 14.72 6.4 20.32 6.08 7.68 15.68 11.68 27.68 11.68 11.36 0 22.72-4.48 29.92-13.12l32.48 25.92c-15.36 20.32-38.72 30.72-65.28 30.72-26.88 0-49.44-11.68-60.96-29.44zM214.08 34.24h46.08l8.8 28.48h46.24l-41.76 83.68h-40.96l-18.08-54.72-18.08 54.72h-40.96L113.6 62.72h46.08l8.32 28.48zM340.32 134.56c-28.16 0-52.16-19.84-52.16-53.6 0-30.24 19.2-52 50.88-52 18.56 0 31.2 8.48 37.44 17.28V8h44.48v142.4h-44.48v-15.84c-7.36 10.72-20.8 19.84-36.16 19.84zm15.84-33.12c14.24 0 24.96-10.72 24.96-24.96 0-14.56-10.72-25.28-24.96-25.28-13.92 0-24.64 10.72-24.64 25.28 0 14.24 10.72 24.96 24.64 24.96zM476.16 34.24H521.6l41.28 115.84H518.4l-6.72-21.92h-45.12l-7.04 21.92h-44.16zm24.8 66.88h22.24l-11.04-35.84zM584.64 81.44c0-30.56 20.64-52.48 51.84-52.48 21.28 0 34.72 9.12 41.12 17.76V34.24H722v115.84h-44.48v-17.12c-6.4 8.8-19.68 19.2-41.12 19.2-31.2 0-51.84-21.92-51.84-53.76zm93.28.64c0-15.84-10.72-26.88-25.28-26.88-14.24 0-25.28 11.36-25.28 26.88 0 15.84 11.04 27.04 25.28 27.04 14.56 0 25.28-11.2 25.28-27.04z";

const CAMERA_PATH =
  "M96 36c8 0 13.6-3.2 18.24-10.56l14.4-22.72C132.48 1.28 137.92 0 143.84 0h112.32c5.92 0 11.36 1.28 15.2 5.92l14.56 20.16C292.64 33.28 298.08 36 306.08 36H360c44.16 0 80 35.84 80 80v180c0 44.16-35.84 80-80 80H72c-44.16 0-80-35.84-80-80V116c0-44.16 35.84-80 80-80h24zM216 156c-49.12 0-88.96 39.84-88.96 88.96 0 49.12 39.84 88.96 88.96 88.96s88.96-39.84 88.96-88.96C304.96 195.84 265.12 156 216 156zm0 136c-25.92 0-47.04-21.12-47.04-47.04 0-25.92 21.12-47.04 47.04-47.04 25.92 0 47.04 21.12 47.04 47.04 0 25.92-21.12 47.04-47.04 47.04zm172.8-159.04c-12.16 0-22.08 9.92-22.08 22.08 0 12.16 9.92 22.08 22.08 22.08 12.16 0 22.08-9.92 22.08-22.08 0-12.16-9.92-22.08-22.08-22.08z";

const WAIT = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

function useCanonCameraLoop() {
  const [phase, setPhase] = useState<"logo" | "morph" | "camera">("logo");

  useEffect(() => {
    let active = true;

    const sequence = async () => {
      while (active) {
        setPhase("logo");
        await WAIT(1600);
        setPhase("morph");
        await WAIT(2400);
        setPhase("camera");
        await WAIT(2400);
      }
    };

    sequence();

    return () => {
      active = false;
    };
  }, []);

  return phase;
}

export function CanonMorph() {
  const phase = useCanonCameraLoop();
  const progress = useMotionValue(0);
  const [currentPath, setCurrentPath] = useState(CANON_PATH);

  useEffect(() => {
    if (phase === "morph") {
      const controls = animate(progress, 1, {
        duration: 1.8,
        ease: [0.45, 0, 0.25, 1]
      });
      return () => controls.stop();
    }
    if (phase === "logo") {
      progress.set(0);
    }
    if (phase === "camera") {
      progress.set(1);
    }
  }, [phase, progress]);

  const interpolator = useMemo(
    () => interpolatePath(CANON_PATH, CAMERA_PATH, { maxSegmentLength: 6 }),
    []
  );

  useMotionValueEvent(progress, "change", (value) => {
    setCurrentPath(interpolator(value));
  });

  return (
    <section className="flex flex-1 flex-col items-center justify-center px-6 py-24">
      <motion.div
        className="relative flex aspect-[16/9] w-full max-w-5xl items-center justify-center overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-neutral-900 via-neutral-950 to-black p-12 shadow-2xl"
        animate={{
          boxShadow:
            phase === "camera"
              ? "0 40px 80px rgba(0,0,0,0.65)"
              : "0 24px 60px rgba(0,0,0,0.45)"
        }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
      >
        <motion.div
          className="absolute inset-0 bg-gradient-to-tr from-canonRed/10 via-transparent to-white/5"
          animate={{
            opacity: phase === "logo" ? 0.35 : 0.15,
            rotate: phase === "camera" ? 12 : 0
          }}
          transition={{ duration: 2.2, ease: "easeInOut" }}
        />

        <div className="relative flex h-[360px] w-[640px] items-center justify-center">
          <motion.svg
            viewBox="0 0 762 404"
            className="h-full w-full"
            animate={{
              scale: phase === "logo" ? 1.1 : phase === "morph" ? 1.05 : 1,
              rotate: phase === "camera" ? 0 : phase === "morph" ? -2 : 0
            }}
            transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
          >
            <defs>
              <linearGradient id="canonMorphPaint" x1="0%" x2="100%">
                <stop offset="0%" stopColor="#BC0024" />
                <stop offset="65%" stopColor="#F02A52" />
                <stop offset="100%" stopColor="#FF708F" />
              </linearGradient>
              <linearGradient id="cameraPaint" x1="10%" x2="90%">
                <stop offset="0%" stopColor="#16040A" />
                <stop offset="50%" stopColor="#1E1E1E" />
                <stop offset="100%" stopColor="#101010" />
              </linearGradient>
            </defs>

            <motion.path
              d={currentPath}
              fill="url(#canonMorphPaint)"
              className="drop-shadow-[0_20px_45px_rgba(188,0,36,0.35)]"
              transition={{ duration: 1.5, ease: "easeInOut" }}
            />
            <motion.path
              d="M216 116c-70.56 0-128 57.44-128 128s57.44 128 128 128 128-57.44 128-128S286.56 116 216 116Zm0 214.4c-47.36 0-86.4-39.04-86.4-86.4s39.04-86.4 86.4-86.4 86.4 39.04 86.4 86.4-39.04 86.4-86.4 86.4Z"
              fill="url(#cameraPaint)"
              opacity={phase === "camera" ? 0.75 : phase === "morph" ? 0.35 : 0}
              animate={{
                opacity:
                  phase === "camera" ? 0.9 : phase === "morph" ? 0.45 : 0,
                scale: phase === "camera" ? 1 : 0.85
              }}
              transform="translate(96 20)"
              transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
            />
            <motion.circle
              cx="312"
              cy="216"
              r="54"
              fill="url(#canonMorphPaint)"
              opacity={phase === "camera" ? 0.95 : phase === "morph" ? 0.25 : 0}
              transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
            />
            <motion.circle
              cx="480"
              cy="110"
              r="24"
              fill="#BC0024"
              opacity={phase === "camera" ? 0.65 : 0}
              animate={{
                y: phase === "camera" ? 0 : -20,
                scale: phase === "camera" ? 1 : 0.3
              }}
              transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
            />
          </motion.svg>
        </div>

        <motion.div
          className="absolute inset-x-0 bottom-8 mx-auto flex w-full max-w-sm items-center justify-center gap-3 text-sm uppercase tracking-[0.4em] text-white/60"
          animate={{
            opacity: phase === "camera" ? 1 : 0.5,
            letterSpacing:
              phase === "camera" ? "0.5em" : phase === "morph" ? "0.45em" : "0.4em"
          }}
        >
          <motion.span
            animate={{
              opacity: phase === "camera" ? 1 : 0.4,
              y: phase === "camera" ? 0 : 6
            }}
            transition={{ duration: 1.2, ease: "easeOut" }}
          >
            swipe
          </motion.span>
          <motion.span
            animate={{
              opacity: phase === "camera" ? 1 : 0.4,
              y: phase === "camera" ? 0 : 6
            }}
            transition={{ duration: 1.2, ease: "easeOut", delay: 0.05 }}
          >
            to
          </motion.span>
          <motion.span
            animate={{
              opacity: phase === "camera" ? 1 : 0.4,
              y: phase === "camera" ? 0 : 6
            }}
            transition={{ duration: 1.2, ease: "easeOut", delay: 0.1 }}
          >
            focus
          </motion.span>
        </motion.div>
      </motion.div>
    </section>
  );
}
