import { Skeleton } from "@/components/ui/skeleton";

const PLACEHOLDERS = 6;

export function CatalogSkeleton() {
  return (
    <div role="status">
      <span className="sr-only">Carregando serviços</span>
      <div
        aria-hidden="true"
        className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3"
      >
        {Array.from({ length: PLACEHOLDERS }, (_, index) => (
          <div
            key={index}
            className="flex flex-col gap-4 rounded-xl p-4 ring-1 ring-foreground/10"
          >
            <div className="flex flex-col gap-2">
              <Skeleton className="h-7 w-2/3" />
              <Skeleton className="h-12 w-full" />
              <Skeleton className="h-5 w-1/3" />
            </div>
            <div className="flex justify-between">
              <Skeleton className="h-5 w-16" />
              <Skeleton className="h-7 w-24" />
            </div>
            <Skeleton className="h-8 w-full" />
          </div>
        ))}
      </div>
    </div>
  );
}
