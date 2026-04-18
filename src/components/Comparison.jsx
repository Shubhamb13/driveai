const Comparison = ({ cars,comparisonIds }) => {

  const firstCar = cars.find((car)=>car.id == comparisonIds[0]);
  const secondCar = cars.find((car)=>car.id == comparisonIds[1]);

  if (!firstCar || !secondCar) {
    return null
  }

  const rows = [
    ['Type', firstCar.type, secondCar.type],
    ['Price', `₹${firstCar.price} lakh`, `₹${secondCar.price} lakh`],
    ['Seats', firstCar.seats, secondCar.seats],
    ['Range', `${firstCar.range} km`, `${secondCar.range} km`],
    ['Power', firstCar.power, secondCar.power],
    ['Safety', `${firstCar.safety} star`, `${secondCar.safety} star`],
    ['Best for', firstCar.bestFor, secondCar.bestFor],
  ]

  return (
    <section id="comparison" className="bg-slate-950 px-6 py-20 text-white md:px-12 lg:px-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 max-w-2xl">
          <p className="mb-3 text-sm font-bold uppercase tracking-widest text-cyan-300">
            Specs comparison
          </p>
          <h2 className="text-4xl font-black md:text-5xl">
            Compare two DriveAI models side by side.
          </h2>
          <p className="mt-4 text-lg text-slate-300">
            This table starts with a family SUV and the flagship SUV. Later, the
            assistant can change these cars based on the visitor's query.
          </p>
        </div>

        <div className="overflow-x-auto rounded-lg border border-white/10">
          <table className="w-full min-w-[680px] border-collapse bg-white text-left text-slate-900">
            <thead>
              <tr className="bg-cyan-300 text-slate-950">
                <th className="p-4 text-sm font-black uppercase tracking-wide">Spec</th>
                <th className="p-4 text-sm font-black uppercase tracking-wide">
                  {firstCar.name}
                </th>
                <th className="p-4 text-sm font-black uppercase tracking-wide">
                  {secondCar.name}
                </th>
              </tr>
            </thead>

            <tbody>
              {rows.map(([label, firstValue, secondValue]) => (
                <tr key={label} className="border-b border-slate-200 last:border-b-0">
                  <td className="p-4 font-bold text-slate-600">{label}</td>
                  <td className="p-4 font-semibold">{firstValue}</td>
                  <td className="p-4 font-semibold">{secondValue}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}

export default Comparison
