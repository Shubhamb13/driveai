const features = [
  {
    title: 'AI Navigation',
    description:
      'Smart route suggestions, traffic-aware planning, and charging stop guidance for longer drives.',
  },
  {
    title: 'Advanced Safety',
    description:
      'Lane assist, blind spot alerts, emergency braking, and driver attention warnings.',
  },
  {
    title: 'Fast Charging',
    description:
      'Supported DriveAI models can recover charge quickly on public fast-charging networks.',
  },
  {
    title: 'Connected Cabin',
    description:
      'Control climate, check range, review trips, and receive service reminders from the app.',
  },
]

const Features = () => {
  return (
    <section id="features" className="bg-white px-6 py-20 md:px-12 lg:px-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 max-w-2xl">
          <p className="mb-3 text-sm font-bold uppercase tracking-widest text-cyan-700">
            Features
          </p>
          <h2 className="text-4xl font-black text-slate-950 md:text-5xl">
            Built for smarter everyday driving.
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            DriveAI cars combine electric performance, connected software, and
            useful driver assistance across the lineup.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {features.map((feature, index) => (
            <article
              key={feature.title}
              className="rounded-lg border border-slate-200 bg-slate-50 p-6"
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-lg bg-slate-950 text-lg font-black text-cyan-300">
                {index + 1}
              </div>

              <h3 className="text-xl font-black text-slate-950">{feature.title}</h3>
              <p className="mt-3 text-slate-600">{feature.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Features
