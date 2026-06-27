// app/(shop)/products/[id]/loading.tsx
export default function ProductLoading() {
  return (
    <div className="container mx-auto px-6 py-12 animate-pulse">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* هيكل مربع الصورة */}
        <div className="bg-slate-200 h-96 rounded-3xl"></div>
        {/* هيكل النصوص */}
        <div className="flex flex-col gap-4">
          <div className="h-6 bg-slate-200 rounded w-1/4"></div>
          <div className="h-10 bg-slate-200 rounded w-3/4"></div>
          <div className="h-4 bg-slate-200 rounded w-full"></div>
          <div className="h-4 bg-slate-200 rounded w-full"></div>
          <div className="h-12 bg-slate-200 rounded w-1/3 mt-6"></div>
        </div>
      </div>
    </div>
  );
}