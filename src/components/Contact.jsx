const Contact = () => {
  return (
    <section id="contact" className="bg-slate-950 px-6 py-20 text-white md:px-12 lg:px-20">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-2">
        <div>
          <p className="mb-3 text-sm font-bold uppercase tracking-widest text-cyan-300">
            Contact
          </p>
          <h2 className="text-4xl font-black md:text-5xl">
            Visit the DriveAI Experience Studio.
          </h2>
          <p className="mt-4 max-w-xl text-lg text-slate-300">
            Drop by the showroom, ask about available models, or schedule a test
            drive with our team.
          </p>
        </div>

        <div className="grid gap-5">
          <article className="rounded-lg border border-white/10 bg-white/5 p-6">
            <h3 className="text-xl font-black text-cyan-300">Showroom</h3>
            <p className="mt-3 text-slate-300">DriveAI Experience Studio</p>
            <p className="text-slate-300">Marine Drive, Kochi 682031</p>
          </article>

          <article className="rounded-lg border border-white/10 bg-white/5 p-6">
            <h3 className="text-xl font-black text-cyan-300">Contact details</h3>
            <p className="mt-3 text-slate-300">hello@driveai.example</p>
            <p className="text-slate-300">+91 484 555 0198</p>
          </article>

          <article className="rounded-lg border border-white/10 bg-white/5 p-6">
            <h3 className="text-xl font-black text-cyan-300">Open hours</h3>
            <p className="mt-3 text-slate-300">Monday to Saturday</p>
            <p className="text-slate-300">9:30 AM to 7:30 PM</p>
            <p className="text-slate-400">Sunday test drives by appointment.</p>
          </article>
        </div>
      </div>
    </section>
  )
}

export default Contact
