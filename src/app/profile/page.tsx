export const unstable_instant = { prefetch: "static", unstable_disableValidation: true };

const SKILLS_DOMAINS = [
  {
    title: "Languages & Core",
    skills: [
      { name: "Python", icon: "PY" },
      { name: "PySpark", icon: "PS" },
      { name: "SQL", icon: "SQ" },
      { name: "Java", icon: "JV" },
      { name: "SpringBoot", icon: "SB" },
      { name: "Linux", icon: "LX" },
    ],
  },
  {
    title: "AI & Machine Learning",
    skills: [
      { name: "LLMs & RAG", icon: "LM" },
      { name: "PyTorch", icon: "PT" },
      { name: "TensorFlow", icon: "TF" },
      { name: "Hugging Face", icon: "HF" },
      { name: "Scikit-Learn", icon: "SL" },
      { name: "Data Science", icon: "DS" },
    ],
  },
  {
    title: "Cloud & Data Engineering",
    skills: [
      { name: "AWS", icon: "AW" },
      { name: "Databricks", icon: "DB" },
      { name: "Azure", icon: "AZ" },
      { name: "Delta Lake", icon: "DL" },
      { name: "MLflow", icon: "MF" },
      { name: "Git", icon: "GT" },
    ],
  },
];

const CERTIFICATIONS = [
  {
    title: "AWS Certified Machine Learning Associate",
    issuer: "Amazon Web Services",
    period: "Issued Apr 2026 - Expires Apr 2029",
    skills: "Model Deployment, Feature Engineering, MLOps, Monitoring/Logging",
    color: "from-amber-500/20 to-orange-500/20",
    border: "group-hover:border-amber-500/30"
  },
  {
    title: "AWS Certified AI Practitioner",
    issuer: "Amazon Web Services",
    period: "Issued Mar 2026 - Expires Mar 2029",
    skills: "Deep Learning, AWS SageMaker, AWS BedRock, AWS Amazon Q, NLP",
    color: "from-blue-500/20 to-indigo-500/20",
    border: "group-hover:border-blue-500/30"
  },
  {
    title: "Databricks Gen AI & LLM on Databricks",
    issuer: "Databricks",
    period: "Issued Sep 2025 - Expires Sep 2027",
    skills: "Unity Catalog, PySpark, SQL, Delta Lake, AutoML",
    color: "from-emerald-500/20 to-teal-500/20",
    border: "group-hover:border-emerald-500/30"
  },
  {
    title: "Databricks Fundamentals",
    issuer: "Databricks",
    period: "Issued Sep 2025 - Expires Sep 2026",
    skills: "Cloud Data Platform, Spark Architecture, Delta Lake Foundations",
    color: "from-zinc-500/20 to-neutral-500/20",
    border: "group-hover:border-zinc-500/30"
  }
];

const EXPERIENCE = [
  {
    role: "AI Cloud Engineer | Systems Engineer",
    company: "Tata Consultancy Services (TCS)",
    period: "Aug 2024 - Present",
    description: "Innovative AI Cloud Engineer specializing in the BFSI domain, with a proven track record of architecting and deploying high-accuracy agentic AI chatbots, RAG-based systems, and automation tools.",
    bullets: [
      "Led the design and deployment of end-to-end MVPs for global banking and insurance clients, focusing on Boto3-powered serverless workflows, RAG chatbots, and automated document summarizers.",
      "Expert in leveraging AWS, Azure, and Databricks to transform complex financial data into actionable, clean analytics insights.",
      "Bridged the gap between technical development and pre-sales by delivering high-accuracy Exploratory Data Analysis (EDA) and interactive dashboards for stakeholders.",
      "Engineered robust data pipelines using Databricks (Delta Lake, Medallion Architecture), PySpark, and SQL.",
      "Thane office (Olympus A) | Contact: denslin.nunes@tcs.com"
    ],
  },
];

const EDUCATION = [
  {
    degree: "Bachelor of Engineering (B.E.) in Artificial Intelligence and Data Science",
    school: "Fr. Conceicao Rodrigues College of Engineering",
    period: "Jul 2020 - Jun 2024",
    description: "Completed comprehensive undergraduate study specializing in Machine Learning, Deep Learning, Statistics, and Big Data Technologies.",
    grade: "8.38 CGPA"
  }
];

const ACHIEVEMENTS = [
  { title: "TCS AI Idea igniter", desc: "Recognized for driving innovative AI conceptualization." },
  { title: "TCS Xcelerate Warrior", desc: "Awarded for exceptional tech-stack acceleration and delivery." },
  { title: "TCS AI Spark", desc: "Honored for outstanding contributions to internal AI/ML initiatives." },
  { title: "Moisture Minds, Parsec, IIT Dharwad(winner)", desc: "AI Hackathon Winner" },
  { title: "Chemicals Intelligence, IIT Kadakpur (4th)", desc: "AI Hackathon Runner-up" },
  { title: "Shell.AI International (29th)", desc: "AI Hackathon Runner-up" },
  { title: "Tech GigML Hackathon, Doceree (7th)", desc: "AI Hackathon Runner-up" },
  { title: "Tech Gig Code gladiator Finalist (558th position)", desc: "AI Hackathon Runner-up" },
  { title: "Solved over 400+ leetcode Problems", desc: "Built problem-solving skills and algorithmic thinking" }

];

export default function ProfilePage() {
  return (
    <div className="space-y-12 animate-slide-up">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-end gap-4">
          {/* Stylized Avatar Placeholder/Icon */}
          <div className="w-24 h-24 rounded-2xl bg-zinc-900 border-2 border-zinc-800 flex items-center justify-center shadow-lg relative overflow-hidden neon-glow-cyan">
            <span className="font-display font-extrabold text-3xl text-transparent bg-clip-text bg-gradient-to-tr from-emerald-400 to-cyan-400">DN</span>
            <div className="absolute bottom-0 inset-x-0 h-1 bg-gradient-to-r from-emerald-500 to-cyan-500"></div>
          </div>

          <div className="mb-2">
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-5xl font-display font-bold tracking-tight text-white">Denslin Valerian Nunes</h1>
              {/* <span className="inline-flex items-center gap-1.5 py-0.5 px-2.5 rounded-full text-xs font-semibold bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 animate-pulse"></span>
                AI Cloud Engineer @ TCS
              </span> */}
            </div>
            <span className="inline-flex items-center gap-1.5 py-0.5 px-2.5 rounded-full text-xs font-semibold bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 animate-pulse"></span>
              AI & Machine Learning Cloud Engineer
            </span>
            {/* <p className="text-zinc-400 text-lg font-medium mt-1">AI & Machine Learning Cloud Engineer</p> */}
          </div>
        </div>


        {/* Social Actions / Contact Links */}
        <div className="flex items-center gap-2 flex-wrap mb-2">
          <a
            href="https://www.linkedin.com/in/denslinnunes/"
            target="_blank"
            rel="noreferrer"
            className="p-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-400 hover:text-white transition duration-200"
            title="LinkedIn"
            id="linkedin-link"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path fillRule="evenodd" d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" clipRule="evenodd" />
            </svg>
          </a>
          <a
            href="https://github.com/DENSLIN"
            target="_blank"
            rel="noreferrer"
            className="p-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-400 hover:text-white transition duration-200"
            title="GitHub"
            id="github-link"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path fillRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.137 20.162 22 16.418 22 12c0-5.523-4.477-10-10-10z" clipRule="evenodd" />
            </svg>
          </a>
          <a
            href="https://www.kaggle.com/denslinnunes"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1 py-1.5 px-3 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-400 hover:text-white text-xs font-semibold tracking-wide transition duration-200"
            title="Kaggle-link"
          >
            <span>Kaggle</span>
          </a>
          <a
            href="https://leetcode.com/u/DENSLIN/"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1 py-1.5 px-3 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-400 hover:text-white text-xs font-semibold tracking-wide transition duration-200"
            title="Leetcode"
          >
            <span>LeetCode</span>
          </a>
          <a
            href="/Denslin_Nunes_Resume_MAY2026.pdf"
            target="_blank"
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 border border-cyan-500 text-white font-medium text-sm transition duration-200 btn-glow shadow-md shadow-cyan-600/20"
            id="resume-button"
          >
            <img src="/file.svg" className="w-4 h-4 " alt="Resume" />
            <span>View Resume</span>
          </a>
        </div>

      </div>
      {/* Bio snippet */}
      {/* <span className="text-zinc-300 max-w-4xl mt-4 text-sm sm:text-base leading-relaxed">
        Innovative AI Cloud Engineer.
        Proven track record of architecting and deploying high-accuracy agentic AI chatbots,
        RAG-based architectures, and medallion-structured data pipelines leveraging AWS, Azure,
        and Databricks.
      </span> */}
      {/* Bio / Key Focus */}
      <section className="space-y-4">
        <h2 className="text-xl font-display font-bold text-white flex items-center gap-2">
          <span className="w-1.5 h-6 rounded bg-emerald-500"></span>
          Core Specialization
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-5 rounded-2xl bg-zinc-900/40 border border-zinc-800/40 hover:border-zinc-700/60 transition duration-300">
            <h3 className="text-white font-semibold font-display mb-1 flex items-center gap-2">
              <span className="text-emerald-400 text-lg">✦</span> AI & Machine Learning
            </h3>
            <p className="text-zinc-400 text-sm leading-relaxed">
              Architecting agentic AI chatbots, RAG (Retrieval-Augmented Generation) pipelines, and computer vision systems using PyTorch, Hugging Face, and LLM frameworks.
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-zinc-900/40 border border-zinc-800/40 hover:border-zinc-700/60 transition duration-300">
            <h3 className="text-white font-semibold font-display mb-1 flex items-center gap-2">
              <span className="text-cyan-400 text-lg">✦</span> Cloud & Data Engineering
            </h3>
            <p className="text-zinc-400 text-sm leading-relaxed">
              Designing scalable serverless workflows and medallion data pipelines (Delta Lake, Medallion Architecture) on AWS, Azure, and Databricks with Spark.
            </p>
          </div>
        </div>
      </section>

      {/* Skills Grid */}
      <section className="space-y-4">
        <h2 className="text-xl font-display font-bold text-white flex items-center gap-2">
          <span className="w-1.5 h-6 rounded bg-indigo-500"></span>
          Technical Toolkit
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SKILLS_DOMAINS.map((domain) => (
            <div key={domain.title} className="space-y-3">
              <h3 className="text-zinc-400 text-xs font-semibold uppercase tracking-wider pl-1">{domain.title}</h3>
              <div className="grid grid-cols-2 gap-2">
                {domain.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="p-2.5 rounded-xl bg-zinc-900/50 hover:bg-zinc-900 border border-zinc-850 hover:border-zinc-700 transition duration-200 flex items-center gap-2 cursor-default group"
                  >
                    <span className="w-6 h-6 rounded-md bg-zinc-805 border border-zinc-800 flex items-center justify-center text-[10px] font-bold text-zinc-400 group-hover:text-emerald-400 group-hover:border-emerald-500/30 transition duration-200">
                      {skill.icon}
                    </span>
                    <span className="text-zinc-300 text-xs font-medium group-hover:text-white transition duration-200">{skill.name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Certifications Grid */}
      <section className="space-y-4">
        <h2 className="text-xl font-display font-bold text-white flex items-center gap-2">
          <span className="w-1.5 h-6 rounded bg-amber-500"></span>
          Certifications & Accreditations
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {CERTIFICATIONS.map((cert) => (
            <div
              key={cert.title}
              className={`p-5 rounded-2xl bg-zinc-900/30 border border-zinc-850 hover:border-zinc-700/60 transition duration-300 flex flex-col justify-between group`}
            >
              <div>
                <div className="flex justify-between items-start gap-2 mb-2">
                  <h3 className="text-white font-semibold font-display text-sm sm:text-base leading-tight group-hover:text-cyan-400 transition duration-200">
                    {cert.title}
                  </h3>
                </div>
                <p className="text-zinc-400 text-xs font-medium mb-1">{cert.issuer}</p>
                <p className="text-zinc-500 text-[11px] leading-relaxed italic">{cert.skills}</p>
              </div>
              <div className="mt-4 pt-2 border-t border-zinc-850/40 flex items-center justify-between">
                <span className="inline-flex py-0.5 px-2 rounded-md text-[10px] font-semibold bg-zinc-850/50 border border-zinc-800 text-zinc-400">
                  {cert.period}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Experience Timeline */}
      <section className="space-y-4">
        <h2 className="text-xl font-display font-bold text-white flex items-center gap-2">
          <span className="w-1.5 h-6 rounded bg-cyan-500"></span>
          Professional Experience
        </h2>
        <div className="relative border-l border-zinc-850 pl-6 sm:pl-8 ml-3 space-y-10 py-2">
          {EXPERIENCE.map((exp, idx) => (
            <div key={exp.role + idx} className="relative group">
              {/* Timeline dot */}
              <span className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-4 h-4 rounded-full bg-zinc-900 border-2 border-zinc-750 group-hover:border-emerald-500 group-hover:bg-emerald-500 transition-all duration-300 flex items-center justify-center">
                <span className="w-1 h-1 rounded-full bg-transparent group-hover:bg-white transition duration-300"></span>
              </span>

              <div className="space-y-2">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <div>
                    <h3 className="text-lg font-semibold text-white group-hover:text-emerald-400 transition duration-250 font-display">
                      {exp.role}
                    </h3>
                    <p className="text-zinc-400 font-medium text-sm">
                      {exp.company}
                    </p>
                  </div>
                  <span className="inline-flex py-1 px-2.5 rounded-full text-xs font-semibold bg-zinc-900 border border-zinc-800 text-zinc-400 h-fit w-fit">
                    {exp.period}
                  </span>
                </div>
                <p className="text-zinc-400 text-sm leading-relaxed">{exp.description}</p>
                <ul className="space-y-1.5 pt-1">
                  {exp.bullets.map((bullet, bIdx) => (
                    <li key={bIdx} className="text-zinc-400 text-xs flex items-start gap-2 leading-relaxed">
                      <span className="text-emerald-500/70 select-none mt-0.5">•</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Education */}
      <section className="space-y-4">
        <h2 className="text-xl font-display font-bold text-white flex items-center gap-2">
          <span className="w-1.5 h-6 rounded bg-purple-500"></span>
          Education
        </h2>
        {EDUCATION.map((edu) => (
          <div
            key={edu.degree}
            className="p-5 rounded-2xl bg-zinc-900/40 border border-zinc-800/40 hover:border-zinc-700/60 transition duration-300 space-y-2"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
              <h3 className="text-white font-semibold font-display text-base leading-tight">
                {edu.degree}
              </h3>
              <span className="inline-flex py-0.5 px-2.5 rounded-full text-[10px] font-semibold bg-zinc-850 border border-zinc-800 text-zinc-400 h-fit w-fit">
                {edu.period}
              </span>
            </div>
            <p className="text-zinc-400 text-xs sm:text-sm">{edu.school}</p>
            <p className="text-zinc-500 text-xs leading-relaxed">{edu.description}</p>
            <div className="pt-2 flex items-center gap-2">
              <span className="inline-flex py-0.5 px-2 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold">
                {edu.grade}
              </span>
            </div>
          </div>
        ))}
      </section>

      {/* Achievements */}
      <section className="space-y-4">
        <h2 className="text-xl font-display font-bold text-white flex items-center gap-2">
          <span className="w-1.5 h-6 rounded bg-rose-500"></span>
          Achievements & Honors
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {ACHIEVEMENTS.map((ach) => (
            <div
              key={ach.title}
              className="p-4 rounded-xl bg-zinc-900/40 border border-zinc-850 hover:border-zinc-700/60 transition duration-300 space-y-1.5"
            >
              <h3 className="text-rose-450 font-bold font-display text-sm leading-tight uppercase tracking-wide">
                {ach.title}
              </h3>
              <p className="text-zinc-400 text-xs leading-relaxed">
                {ach.desc}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}