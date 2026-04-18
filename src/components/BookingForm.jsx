  
const BookingForm = ({ cars,bookingData,setBookingData }) => {
  
  return (
    <section id="booking" className="bg-white px-6 py-20 md:px-12 lg:px-20">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <div>
          <p className="mb-3 text-sm font-bold uppercase tracking-widest text-cyan-700">
            Test drive
          </p>
          <h2 className="text-4xl font-black text-slate-950 md:text-5xl">
            Book a DriveAI test drive.
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            Choose a model, city, and preferred date. Later, the assistant will
            be able to fill these fields from a natural language request.
          </p>
        </div>

        <form className="grid gap-5 rounded-lg border border-slate-200 bg-slate-50 p-6 shadow-sm">
          <div className="grid gap-5 md:grid-cols-2">
            <label className="grid gap-2 font-bold text-slate-700">
              Full name
              <input
                type="text"
                placeholder="Your name"
                className="rounded-lg border border-slate-300 bg-white px-4 py-3 font-normal outline-none focus:border-cyan-600"
              />
            </label>

            <label className="grid gap-2 font-bold text-slate-700">
              Phone or email
              <input
                type="text"
                placeholder="you@example.com"
                className="rounded-lg border border-slate-300 bg-white px-4 py-3 font-normal outline-none focus:border-cyan-600"
              />
            </label>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <label className="grid gap-2 font-bold text-slate-700">
              Preferred model
              <select className="rounded-lg border border-slate-300 bg-white px-4 py-3 font-normal outline-none focus:border-cyan-600" value={bookingData.model} onChange={(e)=>setBookingData({...bookingData,model:e.target.value})}>
                <option value="" >Select a model</option>
                {cars.map((car) => (
                  <option key={car.id} value={car.name}>
                    {car.name}
                  </option>
                ))}
              </select>
            </label>

            <label className="grid gap-2 font-bold text-slate-700">
              City
              <input
                type="text"
                value={bookingData.city}
                onChange={(e)=>setBookingData({...bookingData,city:e.target.value})}
                placeholder="Kochi"
                className="rounded-lg border border-slate-300 bg-white px-4 py-3 font-normal outline-none focus:border-cyan-600"
              />
            </label>
          </div>

          <label className="grid gap-2 font-bold text-slate-700">
            Preferred date
            <input
              type="date"
              value={bookingData.date}
              onChange={(e)=>setBookingData({...bookingData,date:e.target.value})}
              className="rounded-lg border border-slate-300 bg-white px-4 py-3 font-normal outline-none focus:border-cyan-600"
            />
          </label>

          <label className="grid gap-2 font-bold text-slate-700">
            Notes
            <textarea
              rows="4"
              placeholder="Tell us anything we should know before the drive."
              className="resize-none rounded-lg border border-slate-300 bg-white px-4 py-3 font-normal outline-none focus:border-cyan-600"
            />
          </label>

          <button
            type="button"
            className="rounded-lg bg-slate-950 px-6 py-3 font-bold text-white transition hover:bg-cyan-700"
          >
            Submit request
          </button>
        </form>
      </div>
    </section>
  )
}

export default BookingForm
