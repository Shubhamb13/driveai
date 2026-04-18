const Hero = () => {
  const heroImage =
    'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=900&q=80'

  return (
    <section
      id="hero"
      className="min-h-screen bg-slate-950 px-6 py-10 text-white md:px-12 lg:px-20"
    >
      <nav className="flex items-center justify-between">
        <a href="#hero" className="text-2xl font-bold tracking-wide">
          DriveAI
        </a>

        <a
          href="#models"
          className="rounded-lg border border-white/30 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white hover:text-slate-950"
        >
          Explore cars
        </a>
      </nav>

      <div className="mx-auto grid max-w-6xl items-center gap-12 py-20 lg:grid-cols-2 lg:py-28">
        <div>
          <p className="mb-4 text-sm font-bold uppercase tracking-widest text-cyan-300">
            AI navigated car showroom
          </p>

          <h1 className="text-5xl font-black leading-tight md:text-6xl">
            Find your next car by asking for it.
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
            DriveAI is a fictional smart dealership where the assistant can filter
            models, compare specs, update prices, and help book a test drive.
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <a
              href="#models"
              className="rounded-lg bg-cyan-300 px-6 py-3 text-center font-bold text-slate-950 transition hover:bg-cyan-200"
            >
              View models
            </a>

            <a
              href="#booking"
              className="rounded-lg border border-white/30 px-6 py-3 text-center font-bold text-white transition hover:bg-white hover:text-slate-950"
            >
              Book test drive
            </a>
          </div>
        </div>

        <div className="rounded-lg border border-white/10 bg-white/5 p-6 shadow-2xl">
          <img
            src={heroImage}
            alt="Black sports car in a modern showroom"
            className="mx-auto aspect-[4/3] w-full max-w-md rounded-lg object-cover"
          />

          <div className="mt-6 grid grid-cols-3 gap-3 text-center">
            <div className="rounded-lg bg-white/10 p-3">
              <p className="text-2xl font-bold">520</p>
              <p className="text-xs text-slate-300">km range</p>
            </div>
            <div className="rounded-lg bg-white/10 p-3">
              <p className="text-2xl font-bold">5</p>
              <p className="text-xs text-slate-300">star safety</p>
            </div>
            <div className="rounded-lg bg-white/10 p-3">
              <p className="text-2xl font-bold">AI</p>
              <p className="text-xs text-slate-300">guided</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
