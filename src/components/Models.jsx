const Models = ({ cars, highlightedCarId }) => {
  return (
    <section id="models" className="bg-slate-100 px-6 py-20 md:px-12 lg:px-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 max-w-2xl">
          <p className="mb-3 text-sm font-bold uppercase tracking-widest text-cyan-700">
            Our models
          </p>
          <h2 className="text-4xl font-black text-slate-950 md:text-5xl">
            Choose from the DriveAI lineup.
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            Every model below comes from one shared data file, so later the AI
            assistant can filter, compare, and recommend from the same source.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {cars.map((car) => (
            <article
              key={car.id}
              className={`overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl${
                highlightedCarId.includes(car.id)
                  ? "border-amber-500 ring-4 ring-amber-500"
                  : "border-slate-200"
              }`}
            >
              <img
                src={car.image}
                alt={car.name}
                className="h-56 w-full object-cover"
              />

              <div className="p-5">
                <div className="mb-3 flex items-center justify-between gap-3">
                  <p className="rounded-full bg-cyan-100 px-3 py-1 text-sm font-bold text-cyan-800">
                    {car.type}
                  </p>
                  <p className="font-black text-slate-950">₹{car.price} lakh</p>
                </div>

                <h3 className="text-2xl font-black text-slate-950">
                  {car.name}
                </h3>
                <p className="mt-2 text-slate-600">{car.bestFor}</p>

                <div className="mt-5 grid grid-cols-3 gap-3 text-center">
                  <div className="rounded-lg bg-slate-100 p-3">
                    <p className="font-black text-slate-950">{car.seats}</p>
                    <p className="text-xs text-slate-500">Seats</p>
                  </div>
                  <div className="rounded-lg bg-slate-100 p-3">
                    <p className="font-black text-slate-950">{car.range}</p>
                    <p className="text-xs text-slate-500">Range</p>
                  </div>
                  <div className="rounded-lg bg-slate-100 p-3">
                    <p className="font-black text-slate-950">{car.safety}</p>
                    <p className="text-xs text-slate-500">Safety</p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {car.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-slate-200 px-3 py-1 text-sm font-semibold text-slate-600"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Models;
