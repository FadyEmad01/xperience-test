import React from "react";

// Simple skeleton component
function Skeleton({ className }: { className: string }) {
  return (
    <div className={`animate-pulse bg-white/5 rounded-md ${className}`} />
  );
}

export default function CourseLoading() {
  return (
    <div className="min-h-screen bg-black text-white pb-20">
      {/* Background Glow Placeholder */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] opacity-20 pointer-events-none"
        style={{ background: 'radial-gradient(circle at 50% 0%, #47B671 0%, transparent 70%)' }} />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-12">
          {/* Left Column Skeleton */}
          <div className="lg:col-span-7 space-y-8">
            {/* Back Link */}
            <Skeleton className="h-5 w-32" />

            {/* Badges */}
            <div className="flex gap-3">
              <Skeleton className="h-7 w-24 rounded-full bg-[#47B671]/10" />
              <Skeleton className="h-7 w-20 rounded-full" />
            </div>

            {/* Title */}
            <div className="space-y-2">
              <Skeleton className="h-12 w-full max-w-2xl" />
              <Skeleton className="h-12 w-3/4 max-w-xl" />
            </div>

            {/* Subtitle */}
            <Skeleton className="h-6 w-full max-w-xl" />

            {/* Stats */}
            <div className="flex gap-6">
              <Skeleton className="h-5 w-32" />
              <Skeleton className="h-5 w-32" />
              <Skeleton className="h-5 w-24" />
            </div>

            {/* Instructor */}
            <div className="flex items-center gap-4 pt-4">
              <div className="h-12 w-12 rounded-full bg-white/10 animate-pulse" />
              <div className="space-y-2">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-5 w-40" />
              </div>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2">
              {Array.from({ length: 5 }).map((_, i) => (
                <Skeleton key={i} className="h-6 w-16 rounded-md" />
              ))}
            </div>

            {/* What You'll Learn Card */}
            <div className="p-6 md:p-8 rounded-[28px] border border-white/10 bg-white/[0.02] space-y-6">
              <Skeleton className="h-8 w-48" />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="flex gap-3">
                    <div className="h-5 w-5 rounded-full bg-[#47B671]/20 animate-pulse" />
                    <Skeleton className="h-5 flex-1" />
                  </div>
                ))}
              </div>
            </div>

            {/* Course Content */}
            <div className="space-y-4">
              <Skeleton className="h-8 w-48" />
              {Array.from({ length: 4 }).map((_, i) => (
                <div
                  key={i}
                  className="border border-white/10 bg-white/[0.02] rounded-2xl p-4 space-y-3"
                >
                  <Skeleton className="h-6 w-full max-w-md" />
                  <Skeleton className="h-4 w-32" />
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Sidebar Skeleton */}
          <div className="lg:col-span-5">
            <div className="sticky top-24 p-1 rounded-[32px] border border-white/10 bg-[#0A0A0A]">
              {/* Video Preview */}
              <div className="aspect-video rounded-[28px] bg-zinc-900 animate-pulse" />

              <div className="p-6 space-y-6">
                {/* Price */}
                <div className="flex items-baseline gap-3">
                  <Skeleton className="h-10 w-24" />
                  <Skeleton className="h-6 w-20" />
                </div>

                {/* Button */}
                <div className="h-14 w-full rounded-xl bg-[#47B671]/20 animate-pulse" />

                {/* Features */}
                <div className="space-y-4 pt-4 border-t border-white/5">
                  <Skeleton className="h-4 w-32" />
                  <div className="space-y-3">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <div key={i} className="flex items-center gap-3">
                        <div className="h-5 w-5 rounded-full bg-white/10 animate-pulse" />
                        <Skeleton className="h-4 flex-1 max-w-xs" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
