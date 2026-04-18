const Pricing = ({ cars, currency }) => {

  const FormatPricing = (price) => {
    if (currency === "USD") {
      const usdPrice = Math.round((price * 100000) / 91);
      return `$${usdPrice.toLocaleString("en-US")}`;
    }
    return `₹${price} lakh`;
  };
  return (
    <section id="pricing" className="bg-slate-100 px-6 py-20 md:px-12 lg:px-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 max-w-2xl">
          <p className="mb-3 text-sm font-bold uppercase tracking-widest text-cyan-700">
            Pricing
          </p>
          <h2 className="text-4xl font-black text-slate-950 md:text-5xl">
            Simple starting prices for every model.
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            Prices are shown in Indian lakhs for now. Later, the assistant can
            switch this section to dollars when a visitor asks.
          </p>
        </div>

        <div className="grid gap-4">
          {cars.map((car) => (
            <article
              key={car.id}
              className="flex flex-col gap-4 rounded-lg border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <p className="text-sm font-bold uppercase tracking-wide text-cyan-700">
                  {car.type}
                </p>
                <h3 className="mt-1 text-2xl font-black text-slate-950">
                  {car.name}
                </h3>
                <p className="mt-1 text-slate-600">{car.bestFor}</p>
              </div>

              <div className="sm:text-right">
                <p className="text-sm font-semibold text-slate-500">
                  Starting at
                </p>
                <p className="text-3xl font-black text-slate-950">
                  {FormatPricing(car.price)}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
