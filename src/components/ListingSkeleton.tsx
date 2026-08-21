import React from "react";

export default function ListingSkeleton({ viewMode = "grid" }: { viewMode?: "grid" | "list" }) {
  if (viewMode === "list") {
    return (
      <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-2xs animate-pulse flex items-center justify-between gap-4">
        <div className="flex items-center gap-4 flex-1">
          <div className="w-16 h-16 rounded-xl bg-slate-200 shrink-0" />
          <div className="space-y-2 flex-1">
            <div className="h-4 bg-slate-200 rounded-md w-2/3" />
            <div className="h-3 bg-slate-100 rounded-md w-1/3" />
          </div>
        </div>
        <div className="h-5 bg-slate-200 rounded-md w-16" />
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-2xs animate-pulse space-y-3">
      <div className="w-full h-36 rounded-xl bg-slate-200" />
      <div className="h-4 bg-slate-200 rounded-md w-3/4" />
      <div className="h-4 bg-slate-200 rounded-md w-1/3" />
      <div className="flex justify-between items-center pt-3 border-t border-slate-100">
        <div className="h-3 bg-slate-100 rounded-md w-16" />
        <div className="h-3 bg-slate-100 rounded-md w-14" />
      </div>
    </div>
  );
}