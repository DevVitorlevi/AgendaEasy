import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <main
      id="conteudo"
      tabIndex={-1}
      className="mx-auto w-full max-w-md space-y-4 px-6 py-20"
      aria-busy="true"
    >
      <p role="status" className="sr-only">
        Carregando…
      </p>
      <Skeleton className="h-8 w-2/3" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-5/6" />
      <Skeleton className="h-11 w-full" />
    </main>
  );
}
