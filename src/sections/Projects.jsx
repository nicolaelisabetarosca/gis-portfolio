import { useState } from "react";

import ProjectCard from "../components/ProjectCard";
import ProjectModal from "../components/ProjectModal";

import vranceaLandcover from "../assets/vrancea-landcover.png";

function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  const projects = [
    {
      number: "01",

      title: "Sentinel-2 Land Use & Land Cover Classification",

      image: vranceaLandcover,

      description:
        "Produced a land use and land cover classification for Vrancea County, Romania, using Sentinel-2 imagery. The workflow combined satellite image processing, supervised classification and cartographic design to identify forests, cropland, urban areas and water bodies.",

      technologies: [
        "QGIS",
        "Sentinel-2",
        "Remote Sensing",
        "Land Cover Classification",
        "Cartography",
      ],

      github: "https://github.com/YOUR_USERNAME/YOUR_REPOSITORY",

      overview:
        "This project demonstrates the complete workflow for producing a supervised land cover classification from Sentinel-2 satellite imagery.",

      objective:
        "Create an accurate land use and land cover map of Vrancea County using freely available Earth observation imagery.",

      studyArea: "Vrancea County, Romania",

      software: [
        "QGIS",
        "Semi-Automatic Classification Plugin",
        "Sentinel-2"
      ],

      workflow: [
        "Acquire Sentinel-2 imagery",
        "Pre-process satellite imagery",
        "Generate training samples",
        "Perform supervised classification",
        "Post-process the raster",
        "Design the final cartographic layout"
      ]
    },

    {
      number: "02",

      title: "Project Two",

      image: vranceaLandcover,

      description: "Placeholder description.",

      technologies: ["GIS"],

      github: null,

      overview: "",

      objective: "",

      studyArea: "",

      software: [],

      workflow: []
    },

    {
      number: "03",

      title: "Project Three",

      image: vranceaLandcover,

      description: "Placeholder description.",

      technologies: ["GIS"],

      github: null,

      overview: "",

      objective: "",

      studyArea: "",

      software: [],

      workflow: []
    },

    {
      number: "04",

      title: "Project Four",

      image: vranceaLandcover,

      description: "Placeholder description.",

      technologies: ["GIS"],

      github: null,

      overview: "",

      objective: "",

      studyArea: "",

      software: [],

      workflow: []
    },

    {
      number: "05",

      title: "Project Five",

      image: vranceaLandcover,

      description: "Placeholder description.",

      technologies: ["GIS"],

      github: null,

      overview: "",

      objective: "",

      studyArea: "",

      software: [],

      workflow: []
    },

    {
      number: "06",

      title: "Project Six",

      image: vranceaLandcover,

      description: "Placeholder description.",

      technologies: ["GIS"],

      github: null,

      overview: "",

      objective: "",

      studyArea: "",

      software: [],

      workflow: []
    }
  ];

  return (
    <>
      <section
        id="projects"
        className="py-32 px-12 bg-white"
      >
        <div className="max-w-[1700px] mx-auto">

          <div className="mb-20">

            <p className="uppercase tracking-[0.35em] text-sm font-semibold text-emerald-700">
              Featured Work
            </p>

            <div className="flex items-end justify-between mt-4">

              <h2 className="text-5xl font-bold text-gray-900">
                Selected Projects
              </h2>

              <p className="hidden lg:block text-gray-500 max-w-md text-right leading-7">
                A selection of GIS, remote sensing and spatial analysis projects
                showcasing environmental modelling, cartography and spatial
                data analysis.
              </p>

            </div>

          </div>

          <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-x-12 gap-y-20">

            {projects.map((project) => (

              <ProjectCard
                key={project.number}
                project={project}
                onClick={setSelectedProject}
              />

            ))}

          </div>

        </div>

      </section>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

    </>
  );
}

export default Projects;