export default function Loading() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="max-w-7xl mx-auto px-4 md:px-6 py-12 sm:py-16 space-y-8"
    >
      <div className="flex flex-col items-center text-center gap-4">
        <span className="inline-block px-4 py-1.5 bg-[#ffdb58] text-black border-2.5 border-black rounded-xl font-black text-xs uppercase tracking-widest shadow-[3px_3px_0px_#000]">
          Memuat halaman...
        </span>
        <div className="h-10 sm:h-12 w-64 sm:w-80 bg-white border-3 border-black rounded-2xl shadow-[4px_4px_0px_#000] animate-pulse motion-reduce:animate-none" />
        <div className="h-4 w-72 sm:w-96 bg-white/90 border-2 border-black rounded-lg animate-pulse motion-reduce:animate-none" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[0, 1, 2].map((item) => (
          <div
            key={item}
            className="bg-white border-3 border-black rounded-2xl p-5 shadow-[5px_5px_0px_#000] space-y-4 animate-pulse motion-reduce:animate-none"
          >
            <div className="h-40 bg-[#faf8ff] border-2.5 border-black rounded-xl" />
            <div className="h-5 w-3/4 bg-[#e0d1ff] border-2 border-black rounded-lg" />
            <div className="h-4 w-full bg-neutral-200 border border-black rounded" />
            <div className="h-4 w-2/3 bg-neutral-200 border border-black rounded" />
          </div>
        ))}
      </div>
    </div>
  );
}
