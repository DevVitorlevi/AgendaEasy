import { CatalogSkeleton } from "@/components/features/catalog/CatalogSkeleton";
import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 md:px-6">
      <div aria-hidden="true" className="space-y-3 pt-6 md:pt-10">
        <Skeleton className="h-9 w-56 md:h-12" />
        <Skeleton className="h-6 w-full max-w-md" />
        <Skeleton className="h-16 w-full max-w-md" />
      </div>
      <div className="py-6 md:py-8">
        <CatalogSkeleton />
      </div>
    </div>
  );
}
