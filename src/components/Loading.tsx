export function Loading() {
  return (
    <div className="space-y-4">
      {Array.from({ length: 5 }).map((_, index) => (
        <div
          key={index}
          className="animate-pulse rounded-lg border border-gray-200 bg-white p-4 shadow-sm"
        >
          <div className="mb-3 h-5 w-1/3 rounded bg-gray-200" />

          <div className="mb-2 h-4 w-full rounded bg-gray-200" />

          <div className="h-4 w-2/3 rounded bg-gray-200" />
        </div>
      ))}
    </div>
  );
}
