function Hero() {
  return (
    <section className="bg-white py-28 px-12">

      <div className="max-w-[1700px] mx-auto">

        <div className="grid lg:grid-cols-2 gap-20 items-center">

          {/* Left */}

          <div>

            <p className="uppercase tracking-[0.35em] text-sm font-semibold text-emerald-700">
              Portfolio
            </p>

            <h1 className="mt-8 text-6xl lg:text-7xl font-bold leading-tight text-gray-900">
              Spatial Analysis,
              <br />
              GIS &
              <br />
              Earth Observation
            </h1>

            <p className="mt-10 text-xl text-gray-600 leading-9 max-w-xl">
              Creating geospatial solutions through mapping,
              remote sensing, environmental modelling and
              data science.
            </p>

          </div>

          {/* Right */}

          <div>

            <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-xl bg-gray-200">

              <img
                src="/hero-map.jpg"
                alt="GIS portfolio"
                className="w-full h-full object-cover"
              />

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Hero;