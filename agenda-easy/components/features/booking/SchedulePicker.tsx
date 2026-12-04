"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeftIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { formatDate } from "@/lib/format";
import type { BookingService } from "@/lib/booking";

import { DatePicker } from "./DatePicker";
import { ServicePicker } from "./ServicePicker";
import { SlotGrid } from "./SlotGrid";
import { StepIndicator } from "./StepIndicator";

type Step = 0 | 1 | 2;

const TITLES: Record<Step, string> = {
  0: "Escolha o serviço",
  1: "Escolha a data",
  2: "Escolha o horário",
};

interface SchedulePickerProps {
  services: BookingService[];
  initialServiceId?: number | null;
}

export function SchedulePicker({
  services,
  initialServiceId = null,
}: SchedulePickerProps) {
  const router = useRouter();
  const [step, setStep] = useState<Step>(initialServiceId === null ? 0 : 1);
  const [serviceId, setServiceId] = useState<number | null>(initialServiceId);
  const [date, setDate] = useState<string | null>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const shouldFocusTitle = useRef(false);

  useEffect(() => {
    if (!shouldFocusTitle.current) return;
    shouldFocusTitle.current = false;
    titleRef.current?.focus();
  }, [step]);

  const service = useMemo(
    () => services.find((item) => item.id === serviceId) ?? null,
    [services, serviceId],
  );

  const availableDates = useMemo(
    () => service?.days.map((day) => day.date) ?? [],
    [service],
  );

  const slots = useMemo(
    () => service?.days.find((day) => day.date === date)?.slots ?? [],
    [service, date],
  );

  function handleSelectService(id: number) {
    shouldFocusTitle.current = true;
    setServiceId(id);
    setDate(null);
    setStep(1);
  }

  function handleSelectDate(value: string) {
    shouldFocusTitle.current = true;
    setDate(value);
    setStep(2);
  }

  function handleSelectSlot(scheduleId: number) {
    router.push(`/reservar/${scheduleId}`);
  }

  function handleBack() {
    shouldFocusTitle.current = true;
    setStep((current) => (current === 2 ? 1 : 0));
  }

  return (
    <div className="flex flex-col gap-6">
      <StepIndicator current={step} />

      {step > 0 && (
        <Button
          type="button"
          variant="ghost"
          className="-ml-2 h-11 self-start md:h-8"
          onClick={handleBack}
        >
          <ArrowLeftIcon strokeWidth={1.75} aria-hidden="true" />
          Voltar
        </Button>
      )}

      <section
        key={step}
        aria-labelledby="etapa-titulo"
        className="flex flex-col gap-4 duration-200 motion-safe:animate-in motion-safe:fade-in-0"
      >
        <div className="flex flex-col gap-1">
          <h2
            id="etapa-titulo"
            ref={titleRef}
            tabIndex={-1}
            className="rounded-lg font-heading text-xl font-semibold outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            {TITLES[step]}
          </h2>
          {service && step > 0 && (
            <p className="text-sm text-muted-foreground">
              {service.nome}
              {step === 2 && date ? ` · ${formatDate(date)}` : ""}
            </p>
          )}
        </div>

        {step === 0 && (
          <ServicePicker
            services={services}
            selectedId={serviceId}
            onSelect={handleSelectService}
          />
        )}

        {step === 1 && (
          <DatePicker
            availableDates={availableDates}
            selected={date}
            onSelect={handleSelectDate}
          />
        )}

        {step === 2 && (
          <SlotGrid
            slots={slots}
            selectedId={null}
            onSelect={handleSelectSlot}
          />
        )}
      </section>
    </div>
  );
}
