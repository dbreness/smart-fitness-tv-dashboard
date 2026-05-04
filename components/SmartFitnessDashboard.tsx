"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Activity,
  Bell,
  ChevronLeft,
  ChevronRight,
  Dumbbell,
  Maximize2,
  Pause,
  Play,
  RotateCcw,
  Timer,
  Volume2,
  VolumeX
} from "lucide-react";
import { Exercise, progressMetrics, rules, workoutDays } from "@/data/workouts";

const buttonBase =
  "inline-flex items-center justify-center gap-3 rounded-md border border-white/10 bg-white/[0.08] px-5 py-4 text-tvLabel font-semibold text-white transition hover:bg-white/[0.14] focus-visible:bg-white/[0.14]";

function formatTime(seconds: number) {
  const minutes = Math.floor(seconds / 60);
  const remaining = seconds % 60;
  return `${minutes}:${remaining.toString().padStart(2, "0")}`;
}

function ExerciseVisual({ exercise, phase }: { exercise: Exercise; phase: "work" | "rest" }) {
  return (
    <div className="relative min-h-[17rem] overflow-hidden rounded-lg border border-white/10 bg-asphalt shadow-panel">
      <div className="absolute inset-0 fitness-grid opacity-70" />
      <motion.div
        className="absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full border-[18px] border-volt/80"
        animate={{ scale: phase === "work" ? [1, 1.12, 1] : 0.86, rotate: phase === "work" ? [0, 8, -8, 0] : 0 }}
        transition={{ duration: phase === "work" ? 1.4 : 0.4, repeat: phase === "work" ? Infinity : 0 }}
      />
      <div className="absolute bottom-7 left-7 right-7 flex items-end justify-between gap-6">
        <div>
          <p className="text-tvLabel uppercase tracking-[0.28em] text-white/45">Guía visual</p>
          <p className="mt-2 text-tvBody font-semibold text-white">{exercise.block}</p>
        </div>
        <div className="rounded-md bg-volt px-5 py-3 text-tvLabel font-black text-coal">{exercise.equipment}</div>
      </div>
    </div>
  );
}

function TrainingMode({
  workout,
  onClose
}: {
  workout: (typeof workoutDays)[number];
  onClose: () => void;
}) {
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<"work" | "rest">("work");
  const [running, setRunning] = useState(true);
  const [sound, setSound] = useState(false);
  const current = workout.exercises[index];
  const next = workout.exercises[index + 1];
  const [seconds, setSeconds] = useState(current?.work ?? 0);

  const beep = useCallback(() => {
    if (!sound || typeof window === "undefined") return;
    const AudioContextClass = window.AudioContext || (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return;
    const context = new AudioContextClass();
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.frequency.value = phase === "work" ? 880 : 440;
    gain.gain.value = 0.08;
    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.start();
    oscillator.stop(context.currentTime + 0.18);
  }, [phase, sound]);

  const resetTimer = useCallback(
    (targetPhase = phase, targetIndex = index) => {
      const target = workout.exercises[targetIndex];
      setSeconds(targetPhase === "work" ? target.work : target.rest);
    },
    [index, phase, workout.exercises]
  );

  const goNext = useCallback(() => {
    setPhase("work");
    setIndex((value) => {
      const nextIndex = Math.min(value + 1, workout.exercises.length - 1);
      setSeconds(workout.exercises[nextIndex].work);
      return nextIndex;
    });
  }, [workout.exercises]);

  const goPrevious = useCallback(() => {
    setPhase("work");
    setIndex((value) => {
      const nextIndex = Math.max(value - 1, 0);
      setSeconds(workout.exercises[nextIndex].work);
      return nextIndex;
    });
  }, [workout.exercises]);

  useEffect(() => {
    if (!running || !current) return;
    const interval = window.setInterval(() => {
      setSeconds((value) => {
        if (value > 1) return value - 1;
        beep();
        if (phase === "work" && current.rest > 0) {
          setPhase("rest");
          return current.rest;
        }
        if (index < workout.exercises.length - 1) {
          setPhase("work");
          const nextExercise = workout.exercises[index + 1];
          setIndex(index + 1);
          return nextExercise.work;
        }
        setRunning(false);
        return 0;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [beep, current, index, phase, running, workout.exercises]);

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") goNext();
      if (event.key === "ArrowLeft") goPrevious();
      if (event.key === " " || event.key === "Enter") setRunning((value) => !value);
      if (event.key.toLowerCase() === "r") resetTimer();
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [goNext, goPrevious, onClose, resetTimer]);

  if (!current) {
    return (
      <div className="fixed inset-0 z-50 grid place-items-center bg-coal p-10 text-center">
        <div>
          <p className="text-tvTitle font-black">{workout.day}</p>
          <p className="mt-4 text-tvBody text-white/70">Este día no tiene rutina obligatoria.</p>
          <button className={`${buttonBase} mt-10`} onClick={onClose}>Volver</button>
        </div>
      </div>
    );
  }

  return (
    <motion.section
      className="fixed inset-0 z-50 overflow-y-auto bg-coal text-white"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className={`min-h-screen p-6 tv:p-10 ${phase === "rest" ? "bg-graphite" : "bg-coal"}`}>
        <div className="grid min-h-[calc(100vh-3rem)] grid-cols-1 gap-6 xl:grid-cols-[1.15fr_0.85fr]">
          <main className="flex flex-col justify-between rounded-lg border border-white/10 bg-white/[0.04] p-6 tv:p-10">
            <div className="flex items-center justify-between gap-5">
              <div>
                <p className="text-tvLabel uppercase tracking-[0.3em] text-volt">{phase === "work" ? "Trabajo" : "Descanso"}</p>
                <h1 className="mt-3 text-tvHero font-black">{current.name}</h1>
              </div>
              <div className="rounded-md border border-white/10 bg-black/30 px-5 py-4 text-tvLabel text-white/70">
                {index + 1}/{workout.exercises.length}
              </div>
            </div>

            <div className="my-8 grid gap-5 md:grid-cols-4">
              {[
                ["Series", current.sets],
                ["Reps", current.reps],
                ["Peso", current.suggestedWeight],
                ["Descanso", current.rest ? `${current.rest}s` : "-"]
              ].map(([label, value]) => (
                <div key={label} className="rounded-lg border border-white/10 bg-black/25 p-5">
                  <p className="text-tvLabel text-white/45">{label}</p>
                  <p className="mt-2 text-tvBody font-black">{value}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between">
              <div>
                <p className="number-tabular text-tvTimer font-black text-volt">{formatTime(seconds)}</p>
                <div className="mt-4 h-4 overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    className={`h-full ${phase === "work" ? "bg-volt" : "bg-aqua"}`}
                    animate={{ width: `${Math.max(4, (seconds / (phase === "work" ? current.work : Math.max(current.rest, 1))) * 100)}%` }}
                  />
                </div>
              </div>
              <div className="flex flex-wrap gap-3">
                <button className={buttonBase} onClick={goPrevious} aria-label="Ejercicio anterior"><ChevronLeft />Anterior</button>
                <button className={buttonBase} onClick={() => setRunning((value) => !value)} aria-label="Pausar o continuar">
                  {running ? <Pause /> : <Play />}{running ? "Pausa" : "Seguir"}
                </button>
                <button className={buttonBase} onClick={() => resetTimer()} aria-label="Reiniciar temporizador"><RotateCcw />Reset</button>
                <button className={buttonBase} onClick={goNext} aria-label="Siguiente ejercicio">Siguiente<ChevronRight /></button>
              </div>
            </div>
          </main>

          <aside className="grid gap-6">
            <ExerciseVisual exercise={current} phase={phase} />
            <div className="rounded-lg border border-white/10 bg-white/[0.04] p-6">
              <p className="text-tvLabel uppercase tracking-[0.25em] text-aqua">Siguiente</p>
              <p className="mt-3 text-tvTitle font-black">{next?.name ?? "Fin de sesión"}</p>
              <p className="mt-3 text-tvBody text-white/55">{next ? `${next.sets} series · ${next.reps}` : "Buen trabajo. Bajá pulsaciones."}</p>
            </div>
            <div className="grid gap-4 rounded-lg border border-white/10 bg-white/[0.04] p-6">
              <InfoBlock title="Postura" items={current.cues} />
              <InfoBlock title="Músculos" items={current.muscles} />
              <InfoBlock title="Errores comunes" items={current.commonMistakes} />
            </div>
            <div className="flex flex-wrap gap-3">
              <button className={buttonBase} onClick={() => setSound((value) => !value)}>{sound ? <Volume2 /> : <VolumeX />}{sound ? "Sonido ON" : "Sonido OFF"}</button>
              <button className={buttonBase} onClick={onClose}>Salir</button>
            </div>
          </aside>
        </div>
      </div>
    </motion.section>
  );
}

function InfoBlock({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h3 className="text-tvLabel font-black uppercase tracking-[0.22em] text-white/45">{title}</h3>
      <div className="mt-2 flex flex-wrap gap-2">
        {items.map((item) => (
          <span key={item} className="rounded-md bg-white/[0.08] px-3 py-2 text-tvLabel text-white/[0.82]">{item}</span>
        ))}
      </div>
    </div>
  );
}

export default function SmartFitnessDashboard() {
  const [selectedId, setSelectedId] = useState("lunes");
  const [training, setTraining] = useState(false);
  const selected = useMemo(() => workoutDays.find((day) => day.id === selectedId) ?? workoutDays[0], [selectedId]);

  const startTraining = async () => {
    setTraining(true);
    if (document.documentElement.requestFullscreen) {
      try {
        await document.documentElement.requestFullscreen();
      } catch {
        // Some TVs block fullscreen unless the browser grants it; the fixed layout still works.
      }
    }
  };

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (training) return;
      const currentIndex = workoutDays.findIndex((day) => day.id === selectedId);
      if (event.key === "ArrowRight") setSelectedId(workoutDays[Math.min(currentIndex + 1, workoutDays.length - 1)].id);
      if (event.key === "ArrowLeft") setSelectedId(workoutDays[Math.max(currentIndex - 1, 0)].id);
      if (event.key === "Enter") startTraining();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [selectedId, training]);

  return (
    <main className="min-h-screen px-5 py-6 text-white sm:px-8 lg:px-12 tv:px-16">
      <section className="mx-auto max-w-[1900px]">
        <header className="flex flex-col gap-6 border-b border-white/10 pb-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="inline-flex items-center gap-3 rounded-md border border-volt/25 bg-volt/10 px-4 py-2 text-tvLabel font-bold text-volt">
              <Activity className="h-5 w-5" /> Pérdida de grasa + músculo
            </div>
            <h1 className="mt-5 max-w-5xl text-tvTitle font-black">Smart Fitness Dashboard</h1>
            <p className="mt-4 max-w-4xl text-tvBody text-white/[0.64]">35 años · 87 kg · 1.70 m · rutina en casa optimizada para TV, control remoto y lectura a distancia.</p>
          </div>
          <div className="grid grid-cols-3 gap-3 text-center">
            {["Enter iniciar", "← → días", "Espacio pausa"].map((shortcut) => (
              <div key={shortcut} className="rounded-md border border-white/10 bg-white/[0.05] px-4 py-3 text-tvLabel text-white/70">{shortcut}</div>
            ))}
          </div>
        </header>

        <section className="mt-8 grid gap-5 lg:grid-cols-7">
          {workoutDays.map((day) => (
            <motion.button
              key={day.id}
              layout
              onClick={() => setSelectedId(day.id)}
              className={`min-h-56 rounded-lg border p-5 text-left transition ${
                selectedId === day.id ? "border-volt bg-volt text-coal shadow-glow" : "border-white/10 bg-white/[0.045] hover:bg-white/[0.075]"
              }`}
            >
              <p className="text-tvLabel font-black uppercase">{day.day}</p>
              <h2 className="mt-5 text-[clamp(1.5rem,2vw,2.7rem)] font-black leading-none">{day.type}</h2>
              <p className={`mt-4 text-tvLabel ${selectedId === day.id ? "text-coal/70" : "text-white/55"}`}>{day.duration}</p>
              <p className={`mt-4 text-tvLabel ${selectedId === day.id ? "text-coal/75" : "text-white/[0.62]"}`}>{day.intensity}</p>
            </motion.button>
          ))}
        </section>

        <section className="mt-8 grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-lg border border-white/10 bg-white/[0.045] p-6 shadow-panel tv:p-8">
            <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
              <div>
                <p className="text-tvLabel uppercase tracking-[0.24em] text-volt">{selected.day}</p>
                <h2 className="mt-3 text-tvTitle font-black">{selected.type}</h2>
                <p className="mt-3 text-tvBody text-white/65">{selected.objective}</p>
              </div>
              <button className={`${buttonBase} bg-volt text-coal hover:bg-volt/90`} onClick={startTraining}>
                <Maximize2 /> Iniciar TV
              </button>
            </div>
            <div className="mt-7 grid gap-4 md:grid-cols-4">
              {[
                ["Duración", selected.duration],
                ["Equipo", selected.equipment],
                ["Intensidad", selected.intensity],
                ["Nota", selected.note]
              ].map(([label, value]) => (
                <div key={label} className="rounded-lg bg-black/25 p-5">
                  <p className="text-tvLabel text-white/[0.42]">{label}</p>
                  <p className="mt-2 text-tvBody font-semibold">{value}</p>
                </div>
              ))}
            </div>
            <div className="mt-7 grid gap-3">
              {selected.exercises.length ? (
                selected.exercises.map((exercise, index) => (
                  <div key={`${exercise.name}-${index}`} className="grid gap-4 rounded-lg border border-white/10 bg-black/20 p-4 md:grid-cols-[auto_1fr_auto] md:items-center">
                    <div className="grid h-14 w-14 place-items-center rounded-md bg-white/[0.08] text-tvLabel font-black">{index + 1}</div>
                    <div>
                      <p className="text-tvBody font-black">{exercise.name}</p>
                      <p className="mt-1 text-tvLabel text-white/50">{exercise.block} · {exercise.equipment}</p>
                    </div>
                    <div className="text-tvLabel text-white/[0.72]">{exercise.sets} series · {exercise.reps} · {exercise.rest ? `${exercise.rest}s` : "sin descanso"}</div>
                  </div>
                ))
              ) : (
                <div className="rounded-lg border border-white/10 bg-black/20 p-8 text-tvBody text-white/65">Día sin rutina obligatoria. Usalo para caminar, jugar fútbol suave o recuperar.</div>
              )}
            </div>
          </div>

          <aside className="grid gap-6">
            <div className="rounded-lg border border-white/10 bg-white/[0.045] p-6">
              <div className="flex items-center gap-3 text-volt"><Timer /><h2 className="text-tvBody font-black">Progreso</h2></div>
              <div className="mt-5 grid grid-cols-2 gap-3">
                {progressMetrics.map((metric) => (
                  <div key={metric.label} className="rounded-lg bg-black/25 p-4">
                    <p className="text-tvLabel text-white/45">{metric.label}</p>
                    <p className="mt-2 text-tvBody font-black">{metric.value}</p>
                    <p className="mt-1 text-tvLabel text-white/45">{metric.target}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-lg border border-white/10 bg-white/[0.045] p-6">
              <div className="flex items-center gap-3 text-aqua"><Bell /><h2 className="text-tvBody font-black">Reglas rápidas</h2></div>
              <div className="mt-5 grid gap-3">
                {rules.map((rule) => (
                  <p key={rule} className="rounded-md bg-black/25 p-4 text-tvLabel text-white/[0.76]">{rule}</p>
                ))}
              </div>
            </div>

            <div className="rounded-lg border border-white/10 bg-white/[0.045] p-6">
              <div className="flex items-center gap-3 text-pulse"><Dumbbell /><h2 className="text-tvBody font-black">Recuperación</h2></div>
              <p className="mt-4 text-tvBody text-white/65">Jueves enfocado en caminata, movilidad de cadera, foam roller y respiración diafragmática para sostener el volumen semanal.</p>
            </div>
          </aside>
        </section>
      </section>

      <AnimatePresence>
        {training && (
          <TrainingMode
            workout={selected}
            onClose={() => {
              setTraining(false);
              if (document.fullscreenElement) void document.exitFullscreen();
            }}
          />
        )}
      </AnimatePresence>
    </main>
  );
}
