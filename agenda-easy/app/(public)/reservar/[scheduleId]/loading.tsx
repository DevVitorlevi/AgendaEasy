import { PublicShell } from "@/components/layout/public/PublicShell";
import { Skeleton } from "@/components/ui/skeleton";

export default function ConfirmarReservaLoading() {
  return (
    <PublicShell width="md">
      <div role="status" aria-live="polite" className="flex flex-col gap-6">
        <span className="sr-only">Carregando horário</span>

        <Skeleton className="h-7 w-full" />

        <div className="flex flex-col gap-2">
          <Skeleton className="h-9 w-2/3 md:h-10" />
          <Skeleton className="h-5 w-full" />
        </div>

        <Skeleton className="h-64 rounded-xl" />
      </div>
    </PublicShell>
  );
}
