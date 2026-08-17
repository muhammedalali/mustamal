interface ListingSkeletonProps {
  viewMode: "grid" | "list";
}

export default function ListingSkeleton({ viewMode }: ListingSkeletonProps) {
  if (viewMode === "grid") {
    return (
      <div className="bg-white rounded-2xl overflow-hidden border border-slate-200/80 shadow-2xs animate-pulse flex flex-col w-full">
        {/* هيكل الصورة */}
        <div className="aspect-4/3 w-full bg-slate-200" />

        {/* هيكل النصوص والبيانات */}
        <div className="p-4 flex flex-col justify-between flex-1 gap-3">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="h-5 w-24 bg-slate-200 rounded-md" />
              <div className="h-4 w-16 bg-slate-100 rounded-md" />
            </div>
            <div className="h-3.5 w-full bg-slate-200 rounded-md" />
            <div className="h-3.5 w-3/4 bg-slate-200 rounded-md" />
          </div>

          <div className="pt-2.5 border-t border-slate-100 flex items-center justify-between">
            <div className="h-3 w-20 bg-slate-100 rounded-md" />
            <div className="h-3 w-14 bg-slate-100 rounded-md" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl overflow-hidden border border-slate-200/80 shadow-2xs animate-pulse flex flex-row items-center p-3.5 gap-4 w-full">
      {/* هيكل الصورة في العرض الطولي */}
      <div className="w-40 sm:w-48 h-32 shrink-0 bg-slate-200 rounded-xl" />

      {/* هيكل النصوص */}
      <div className="flex-1 flex flex-col justify-between h-full py-1 space-y-3">
        <div>
          <div className="flex justify-between items-center mb-2">
            <div className="h-6 w-28 bg-slate-200 rounded-md" />
            <div className="h-4 w-16 bg-slate-100 rounded-md" />
          </div>
          <div className="h-4 w-5/6 bg-slate-200 rounded-md mb-1.5" />
          <div className="h-4 w-1/2 bg-slate-200 rounded-md" />
        </div>

        <div className="pt-2.5 border-t border-slate-100 flex items-center gap-5">
          <div className="h-3.5 w-24 bg-slate-100 rounded-md" />
          <div className="h-3.5 w-16 bg-slate-100 rounded-md" />
        </div>
      </div>
    </div>
  );
}