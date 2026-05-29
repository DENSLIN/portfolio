export const unstable_instant = { prefetch: "static", unstable_disableValidation: true };

const PROJECTS = [
  {
    title: "Contrail Detection ",
    description: "By processing the data we detect live contrails and recommend Air traffic control to avoid Flight highways which \
create fewer contrails, which will minimize contrails, which contribute 2.4% to global warming. ",
    image: "/contrails.png",
    tech: ["PyTorch", "Computer Vision", "Python", "GPU Computing", "AWS"],
    demoLink: "https://www.kaggle.com/code/denslinnunes/maxvit-unet-contrails",
    gitLink: "https://github.com/DENSLIN/contrails_simulator",
  },
  {
    title: "Sustainable biomass supply chain ",
    description: "To establish a cost-effective network of biorefinery in the state of Gujarat based on historical data to reliably \
anticipate future biomass supply by biome, which would aid in creating cost-effective biorefinery distribution.",
    image: "/biomass.png",
    tech: ["Clustering", "Minimax Algorithm", "Python", "GIS Analysis"],
    demoLink: "https://www.kaggle.com/code/denslinnunes/biomass-supply-chain",
    gitLink: "",
  },
  {
    title: "AI-Driven Traffic Light",
    description: "A System that is designed to solve real-life problems, which is 42% time efficient by using Smart algorithms and \
camera detection. which got lots of exposure at the 14th ICCCNT also promoted by Karnataka State Police ",
    image: "/traffic.png",
    tech: ["PyTorch", "Computer Vision", "Python", "YOLO", "OpenCV"],
    demoLink: "https://ieeexplore.ieee.org/document/10306685",
    gitLink: "https://github.com/DENSLIN/TraficLights",
  },
  {
    title: "Sign language Detection",
    description: "A Computer application-based system that converts actions into words. so the mute and deaf community can \
communicate with the world.",
    image: "/sign.png",
    tech: ["Tensorflow", "ASL", "Python", "Keras", "OpenCV"],
    demoLink: "",
    gitLink: "https://github.com/DENSLIN/sign-laguage",
  },
];

export default function ProjectsPage() {
  return (
    <div className="space-y-8 animate-slide-up">
      <div className="flex flex-col gap-2">
        <h2 className="text-xl font-display font-bold text-white flex items-center gap-2">
          <span className="w-1.5 h-6 rounded bg-indigo-500"></span>
          Featured Projects
        </h2>
        <p className="text-zinc-400 text-sm">
          A selection of cloud platforms, real-time web applications, and utility developer systems built using modern toolchains.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {PROJECTS.map((project, idx) => (
          <div
            key={project.title + idx}
            className="group rounded-2xl overflow-hidden bg-zinc-900/40 border border-zinc-850 hover:border-zinc-700/60 shadow-lg hover:shadow-xl transition-all duration-300 flex flex-col glass-panel-hover"
          >
            {/* Project Image Mockup with Hover Zoom */}
            <div className="h-48 overflow-hidden bg-zinc-950 relative border-b border-zinc-850">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/40 to-transparent pointer-events-none"></div>
            </div>

            {/* Content Area */}
            <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <h3 className="text-lg font-bold font-display text-white group-hover:text-indigo-400 transition duration-200">
                  {project.title}
                </h3>
                <p className="text-zinc-450 text-xs sm:text-sm leading-relaxed">
                  {project.description}
                </p>
              </div>

              {/* Tech Stack list */}
              <div className="space-y-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="py-0.5 px-2 rounded-md text-[10px] font-semibold bg-zinc-850 border border-zinc-800 text-zinc-400 group-hover:text-zinc-200 transition duration-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="flex items-center gap-4 pt-2 border-t border-zinc-850/40">
                  <a
                    href={project.demoLink}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1.5 text-xs font-semibold text-white hover:text-indigo-400 transition duration-200"
                  >
                    <span>Live Demo</span>
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                  <a
                    href={project.gitLink}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1.5 text-xs font-medium text-zinc-400 hover:text-white transition duration-200"
                  >
                    <span>View Source</span>
                    <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                      <path fillRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.137 20.162 22 16.418 22 12c0-5.523-4.477-10-10-10z" clipRule="evenodd" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}