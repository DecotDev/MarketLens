/**
 * Automatic Next.js Suspense loading skeleton for /products/[id].
 */
export default function ProductDetailLoading() {
  return (
    <div className="animate-pulse space-y-6">
      <div className="h-5 w-32 rounded bg-slate-200" />
      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <div className="h-72 rounded-xl bg-slate-200" />
          <div className="space-y-4">
            <div className="h-6 w-24 rounded-full bg-slate-200" />
            <div className="h-8 w-3/4 rounded bg-slate-200" />
            <div className="h-20 w-full rounded bg-slate-200" />
            <div className="h-16 w-full rounded bg-slate-200" />
          </div>
        </div>
      </div>
    </div>
  );
}
