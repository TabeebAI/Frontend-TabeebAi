export default function PublicLoading() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center">
      <div className="inline-flex items-center gap-3 text-sm text-muted-foreground">
        <span className="h-2 w-2 rounded-full bg-blue-500 animate-pulse"></span>
        <span>Loading content…</span>
      </div>
    </div>
  );
}

