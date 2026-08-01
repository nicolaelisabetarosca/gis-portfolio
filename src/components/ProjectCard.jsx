function ProjectCard({
  project,
  onClick,
}) {
  return (
    <article
      onClick={() => onClick(project)}
      className="group cursor-pointer"
    >

      <div className="overflow-hidden rounded-3xl bg-gray-100 aspect-[5/4] shadow-sm">

        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

      </div>

      <div className="mt-8">

        <h3 className="text-3xl font-bold">
          {project.title}
        </h3>

        <p className="mt-5 text-gray-600 leading-8">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-3 mt-8">

          {project.technologies.map((tech) => (

            <span
              key={tech}
              className="rounded-full bg-slate-100 px-4 py-2 text-sm"
            >
              {tech}
            </span>

          ))}

        </div>

      </div>

    </article>
  );
}

export default ProjectCard;