export default function Hero() {
  return (
    <section className="relative z-0 h-screen overflow-hidden">
      <video
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src="/video/hero.mp4" type="video/mp4" />
      </video>
      <div className="pointer-events-none absolute inset-0 bg-black/60" />
      <div className="relative flex h-full items-end px-6 pb-24 text-white sm:px-8">
        <div className="max-w-md">
          <p className="mb-4 text-xs uppercase tracking-[0.4em] text-white/80">Motorcycle Workshop</p>
          <h1 className="text-6xl font-black leading-none sm:text-7xl">
            CUB
            <br />
            SYNDICATE
          </h1>
          <p className="mt-6 text-lg leading-8 text-white/90">
            Crafting Timeless Honda Classics.
          </p>
          <p className="mt-3 text-sm uppercase tracking-[0.25em] text-white/70">
            Restoration • Engine Rebuild • Detailing
          </p>
          <button className="mt-10 rounded-full bg-[#C8102E] px-8 py-4 font-semibold text-white">
            Explore Projects
          </button>
        </div>
      </div>
    </section>
  );
}
