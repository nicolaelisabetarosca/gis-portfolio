import EducationCards from "../components/EducationCards";

function Education() {
  return (
    <section
      id="education"
      className="py-32 px-12 bg-white"
    >

      <div className="max-w-[1700px] mx-auto">

        <div className="mb-24">

          <p className="uppercase tracking-[0.35em] text-sm font-semibold text-emerald-700">
            Academic Background
          </p>

          <h2 className="text-5xl font-bold mt-4">
            Education
          </h2>

        </div>

        <div className="grid xl:grid-cols-3 gap-24">

          <div>

            <EducationCards
              university="University of Edinburgh"
              degree="Geographical Information Systems & Earth Observation"
              years="2026 – 2027"
              description="Advanced study of GIS, remote sensing, cartography and environmental modelling using industry-standard geospatial software."
              dissertation="Dissertation title"
            />

          </div>

          <div className="xl:mt-20">

            <EducationCards
              university="University of London"
              degree="MSc Data Science & Artificial Intelligence"
              years="2023 – 2024"
              description="Focused on machine learning, software engineering, statistical modelling and AI applications using Python and modern data science workflows."
              dissertation="Dissertation title"
            />

          </div>

          <div className="xl:mt-40">

            <EducationCards
              university="Brunel University London"
              degree="BSc Sociology"
              years="2016 – 2019"
              description="Developed a strong foundation in qualitative and quantitative research methods, statistical analysis and evidence-based decision making."
              dissertation="Dissertation title"
            />

          </div>

        </div>

      </div>

    </section>
  );
}

export default Education;