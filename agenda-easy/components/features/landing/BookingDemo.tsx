"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

import { cn } from "@/lib/utils";
import { formatDuration, formatPrice } from "@/lib/format";

const DAYS = [
  { weekday: "Seg", day: "12" },
  { weekday: "Ter", day: "13" },
  { weekday: "Qua", day: "14" },
  { weekday: "Qui", day: "15" },
];

const SLOTS = [
  { time: "09:00", taken: false },
  { time: "09:45", taken: true },
  { time: "10:30", taken: false },
  { time: "11:15", taken: false },
  { time: "14:00", taken: true },
  { time: "14:45", taken: false },
];

const FREE_INDEXES = SLOTS.flatMap((slot, index) =>
  slot.taken ? [] : [index],
);

const LOOP_MS = 3000;

export function BookingDemo() {
  const reduceMotion = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const [cursor, setCursor] = useState(0);

  useEffect(() => {
    if (reduceMotion || paused) return;

    const id = window.setInterval(() => {
      setCursor((current) => (current + 1) % FREE_INDEXES.length);
    }, LOOP_MS);

    return () => window.clearInterval(id);
  }, [reduceMotion, paused]);

  const activeIndex = FREE_INDEXES[cursor];
  const activeTime = SLOTS[activeIndex].time;

  return (
    <div
      role="img"
      aria-label={`Exemplo de reserva: corte de cabelo, 45 minutos, ${formatPrice(45)}. Horário selecionado: ${activeTime}.`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="w-full max-w-md rounded-xl bg-card p-5 text-card-foreground ring-1 ring-foreground/10"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-heading text-lg font-semibold">Corte de cabelo</p>
          <p className="text-sm text-muted-foreground">
            <span className="tabular-nums">{formatDuration(45)}</span> ·{" "}
            <span className="tabular-nums">{formatPrice(45)}</span>
          </p>
        </div>
        <span className="rounded-full bg-secondary px-2.5 py-1 text-xs font-medium text-secondary-foreground">
          Exemplo
        </span>
      </div>

      <div className="mt-5 grid grid-cols-4 gap-2">
        {DAYS.map((item, index) => (
          <div
            key={item.day}
            className={cn(
              "flex flex-col items-center rounded-lg border py-2 text-sm",
              index === 1
                ? "border-primary bg-secondary text-primary"
                : "border-border text-muted-foreground",
            )}
          >
            <span className="text-xs">{item.weekday}</span>
            <span className="font-mono font-medium tabular-nums">
              {item.day}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2">
        {SLOTS.map((slot, index) => (
          <div
            key={slot.time}
            className={cn(
              "flex h-11 items-center justify-center rounded-lg border font-mono text-sm tabular-nums transition-colors duration-200",
              slot.taken &&
                "border-transparent bg-muted text-muted-foreground line-through",
              !slot.taken && index !== activeIndex && "border-border",
              index === activeIndex &&
                "border-primary bg-primary text-primary-foreground",
            )}
          >
            {slot.time}
          </div>
        ))}
      </div>

      <div className="mt-5 flex h-11 items-center justify-center rounded-lg bg-cta text-base font-medium text-cta-foreground">
        Reservar às{" "}
        <span className="ml-1 font-mono tabular-nums">{activeTime}</span>
      </div>
    </div>
  );
}
