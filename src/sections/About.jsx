function About() {
  return (
    <section
      id="about"
      className="py-32 px-12 bg-[#fafafa]"
    >

      <div className="max-w-[1700px] mx-auto">

        <div className="grid lg:grid-cols-12 gap-16">

          <div className="lg:col-span-3">

            <h2 className="text-5xl font-bold mt-4 leading-tight">
              About
            </h2>

          </div>

          <div className="lg:col-span-9">

            <p className="text-xl text-gray-600 leading-10 max-w-5xl">

              I'm a software engineer with a background in data science,
              artificial intelligence and research, currently specialising in
              Geographic Information Systems (GIS). My work combines software
              development, spatial analysis and environmental modelling to
              transform complex datasets into meaningful visualisations and
              decision-support tools.

              <br /><br />

              I enjoy working across the full analytical workflow—from data
              collection and preprocessing to spatial modelling, map production
              and interactive visualisation. Whether analysing satellite
              imagery, building machine learning models or developing web-based
              applications, my focus is always on creating clear, reliable and
              user-centred geospatial solutions.

            </p>

          </div>

        </div>

      </div>

    </section>
  );
}

export default About;