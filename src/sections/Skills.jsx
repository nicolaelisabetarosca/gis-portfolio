function Skills() {
  return (
    <section id="skills" className="py-32 px-12 bg-[#fafafa]">
      <div className="max-w-[1700px] mx-auto">

        <div className="mb-20">
          <p className="uppercase tracking-[0.3em] text-emerald-700 text-sm font-semibold">
            Technical Expertise
          </p>

          <h2 className="text-5xl font-bold text-gray-900 mt-4">
            Skills
          </h2>

          <p className="text-gray-600 mt-6 max-w-3xl leading-8 text-lg">
            Technologies, programming languages and software used throughout my
            GIS, remote sensing, data science and software engineering projects.
          </p>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-10">

          {/* GIS */}

          <div className="bg-emerald-50 border border-emerald-200 rounded-3xl p-10 shadow-sm hover:shadow-lg transition-all duration-300">

            <h3 className="text-2xl font-bold text-emerald-800 mb-8">
              🌍 GIS & Spatial Analysis
            </h3>

            <div className="flex flex-wrap gap-3">

              <span className="rounded-full bg-white border border-emerald-200 px-5 py-2 text-sm font-medium text-emerald-800">
                QGIS
              </span>

              <span className="rounded-full bg-white border border-emerald-200 px-5 py-2 text-sm font-medium text-emerald-800">
                ArcGIS Pro
              </span>

              <span className="rounded-full bg-white border border-emerald-200 px-5 py-2 text-sm font-medium text-emerald-800">
                Sentinel
              </span>

              <span className="rounded-full bg-white border border-emerald-200 px-5 py-2 text-sm font-medium text-emerald-800">
                Landsat
              </span>

              <span className="rounded-full bg-white border border-emerald-200 px-5 py-2 text-sm font-medium text-emerald-800">
                Spatial Analysis
              </span>

              <span className="rounded-full bg-white border border-emerald-200 px-5 py-2 text-sm font-medium text-emerald-800">
                Remote Sensing
              </span>

              <span className="rounded-full bg-white border border-emerald-200 px-5 py-2 text-sm font-medium text-emerald-800">
                Cartography
              </span>

            </div>

          </div>

          {/* Programming */}

          <div className="bg-white border border-gray-200 rounded-3xl p-10 shadow-sm hover:shadow-lg transition-all duration-300">

            <h3 className="text-2xl font-bold text-gray-900 mb-8">
              💻 Programming
            </h3>

            <div className="flex flex-wrap gap-3">

              <span className="rounded-full bg-slate-100 px-5 py-2 text-sm font-medium text-gray-700">
                Python
              </span>

              <span className="rounded-full bg-slate-100 px-5 py-2 text-sm font-medium text-gray-700">
                R
              </span>

              <span className="rounded-full bg-slate-100 px-5 py-2 text-sm font-medium text-gray-700">
                SQL
              </span>

              <span className="rounded-full bg-slate-100 px-5 py-2 text-sm font-medium text-gray-700">
                React
              </span>

              <span className="rounded-full bg-slate-100 px-5 py-2 text-sm font-medium text-gray-700">
                HTML
              </span>

              <span className="rounded-full bg-slate-100 px-5 py-2 text-sm font-medium text-gray-700">
                CSS
              </span>

            </div>

          </div>

          {/* Data Science */}

          <div className="bg-white border border-gray-200 rounded-3xl p-10 shadow-sm hover:shadow-lg transition-all duration-300">

            <h3 className="text-2xl font-bold text-gray-900 mb-8">
              🤖 Data Science & AI
            </h3>

            <div className="flex flex-wrap gap-3">

              <span className="rounded-full bg-slate-100 px-5 py-2 text-sm font-medium text-gray-700">
                Classification & Forecasting
              </span>

              <span className="rounded-full bg-slate-100 px-5 py-2 text-sm font-medium text-gray-700">
                Scikit-learn
              </span>

              <span className="rounded-full bg-slate-100 px-5 py-2 text-sm font-medium text-gray-700">
                TensorFlow
              </span>

              <span className="rounded-full bg-slate-100 px-5 py-2 text-sm font-medium text-gray-700">
                Pandas
              </span>

              <span className="rounded-full bg-slate-100 px-5 py-2 text-sm font-medium text-gray-700">
                NumPy
              </span>

              <span className="rounded-full bg-slate-100 px-5 py-2 text-sm font-medium text-gray-700">
                Tableau
              </span>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Skills;