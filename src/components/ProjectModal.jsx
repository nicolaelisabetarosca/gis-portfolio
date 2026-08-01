function ProjectModal({ project, onClose }) {
  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-8"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-3xl max-w-7xl w-full max-h-[92vh] overflow-y-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}

        <div className="flex items-center justify-between px-10 py-6 border-b border-gray-200 sticky top-0 bg-white z-20">

          <h2 className="text-2xl font-bold text-gray-900">
            {project.title}
          </h2>

          <button
            onClick={onClose}
            aria-label="Close project"
            className="w-11 h-11 rounded-full border border-gray-200 hover:bg-gray-100 transition flex items-center justify-center text-2xl text-gray-700"
          >
            ✕
          </button>

        </div>

        {/* Image */}

        <div className="bg-gray-100 flex justify-center p-8">

          <img
            src={project.image}
            alt={project.title}
            className="max-w-full h-auto rounded-xl shadow-md"
          />

        </div>

        {/* Content */}

        <div className="px-12 py-12">

          {/* Overview */}

          <h3 className="text-2xl font-semibold text-gray-900">
            Project Overview
          </h3>

          <p className="mt-6 text-lg text-gray-600 leading-9">
            {project.description}
          </p>

          {/* Technologies */}

          <h3 className="text-2xl font-semibold mt-16 mb-6 text-gray-900">
            Technologies
          </h3>

          <div className="flex flex-wrap gap-3">

            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-full bg-slate-100 px-4 py-2 text-sm font-medium"
              >
                {tech}
              </span>
            ))}

          </div>

          {/* Repository */}

          {project.github && (

            <>

              <h3 className="text-2xl font-semibold mt-16 mb-6 text-gray-900">
                Project Repository
              </h3>

              <div className="rounded-2xl border border-gray-200 bg-gray-50 p-8">

                <p className="text-gray-600 leading-8">
                  The complete source code, processing workflow and
                  supporting files for this project are available on GitHub.
                </p>

                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center mt-8 rounded-xl bg-gray-900 px-6 py-3 text-white font-semibold hover:bg-emerald-700 transition-colors"
                >
                  View GitHub Repository →
                </a>

              </div>

            </>

          )}

        </div>

      </div>

    </div>
  );
}

export default ProjectModal;