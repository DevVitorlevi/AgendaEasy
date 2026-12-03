import { PublicShell } from "@/components/layout/public/PublicShell";
import { Skeleton } from "@/components/ui/skeleton";

export default function ReservarLoading() {
  return (
    <PublicShell>
      <div role="status" aria-live="polite" className="flex flex-col gap-6">
        <span className="sr-only">Carregando horários</span>

        <div className="mb-2 flex flex-col gap-2">
          <Skeleton className="h-9 w-2/3 md:h-10" />
          <Skeleton className="h-5 w-full max-w-md" />
        </div>

        <Skeleton className="h-7 w-full" />
        <Skeleton className="h-6 w-48" />

        <div className="grid gap-3">
          {Array.from({ length: 3 }, (_, index) => (
            <Skeleton key={index} className="h-24 rounded-xl" />
          ))}
        </div>
      </div>
    </PublicShell>
  );
}
