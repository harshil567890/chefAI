export default function LoadingSkeleton() {
  return (
    <div className="w-full h-full min-h-[500px] p-6 sm:p-8 bg-slate-900 border border-slate-800 rounded-3xl shadow-xl animate-pulse flex flex-col">
      {/* Image Skeleton */}
      <div className="w-full h-48 sm:h-64 bg-slate-800 rounded-2xl mb-6"></div>
      
      {/* Title Skeleton */}
      <div className="h-8 bg-slate-800 rounded-md w-3/4 mb-4"></div>
      
      {/* Description Skeleton */}
      <div className="h-4 bg-slate-800 rounded-md w-full mb-2"></div>
      <div className="h-4 bg-slate-800 rounded-md w-5/6 mb-8"></div>
      
      {/* Quick Stats Skeleton */}
      <div className="flex gap-4 mb-8">
        <div className="h-16 flex-1 bg-slate-800/50 rounded-xl"></div>
        <div className="h-16 flex-1 bg-slate-800/50 rounded-xl"></div>
        <div className="h-16 flex-1 bg-slate-800/50 rounded-xl"></div>
      </div>
      
      {/* Content Columns Skeleton */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="col-span-1">
          <div className="h-6 bg-slate-800 rounded-md w-1/2 mb-4"></div>
          <div className="space-y-3">
            <div className="h-4 bg-slate-800 rounded-md w-full"></div>
            <div className="h-4 bg-slate-800 rounded-md w-full"></div>
            <div className="h-4 bg-slate-800 rounded-md w-4/5"></div>
            <div className="h-4 bg-slate-800 rounded-md w-full"></div>
          </div>
        </div>
        <div className="col-span-1 md:col-span-2">
          <div className="h-6 bg-slate-800 rounded-md w-1/3 mb-4"></div>
          <div className="space-y-4">
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-full bg-slate-800 flex-shrink-0"></div>
              <div className="h-12 bg-slate-800 rounded-md w-full"></div>
            </div>
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-full bg-slate-800 flex-shrink-0"></div>
              <div className="h-12 bg-slate-800 rounded-md w-full"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
