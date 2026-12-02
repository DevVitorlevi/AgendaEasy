import { format, isValid, parseISO } from "date-fns";

const FALLBACK = "—";

const brlFormatter = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

export function formatPrice(value: string | number | null | undefined): string {
  if (value === null || value === undefined || value === "") {
    return FALLBACK;
  }

  const amount = Number(value);

  if (!Number.isFinite(amount)) {
    return FALLBACK;
  }

  return brlFormatter.format(amount);
}

export function formatDate(value: string | null | undefined): string {
  if (!value) {
    return FALLBACK;
  }

  const parsed = parseISO(value);

  if (!isValid(parsed)) {
    return FALLBACK;
  }

  return format(parsed, "dd/MM/yyyy");
}

export function formatTime(value: string | null | undefined): string {
  if (!value) {
    return FALLBACK;
  }

  const match = /^(\d{2}):(\d{2})/.exec(value);

  if (!match) {
    return FALLBACK;
  }

  return `${match[1]}:${match[2]}`;
}

export function formatDuration(minutes: number): string {
  if (!Number.isFinite(minutes) || minutes <= 0) {
    return FALLBACK;
  }

  if (minutes < 60) {
    return `${minutes} min`;
  }

  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;

  return rest === 0 ? `${hours} h` : `${hours} h ${rest} min`;
}
