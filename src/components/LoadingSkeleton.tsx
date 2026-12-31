export function RestaurantGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div
      className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
      aria-busy="true"
      aria-label="Loading kitchens"
    >
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          className="overflow-hidden rounded-xl border border-[#E5DFD5] bg-white animate-pulse"
        >
          <div className="aspect-[4/3] w-full bg-[#ECE6DC]" />
          <div className="p-5">
            <div className="flex justify-between">
              <div className="h-3 w-24 rounded bg-[#ECE6DC]" />
              <div className="h-3 w-10 rounded bg-[#ECE6DC]" />
            </div>
            <div className="mt-3 h-5 w-2/3 rounded bg-[#E5DDD0]" />
            <div className="mt-2 h-4 w-full rounded bg-[#EFEAE2]" />
            <div className="mt-5 border-t border-[#F0EAE1] pt-3.5">
              <div className="h-3 w-3/4 rounded bg-[#ECE6DC]" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
