import { motion } from "framer-motion";
import {
  FaPython,
  FaDatabase,
  FaFileExcel,
  FaChartBar,
  FaChartPie,
  FaRobot,
} from "react-icons/fa";
const skills = [
  {
    icon: <FaChartBar size={55} />,
    title: "Power BI",
    level: "Advanced",
    description:
      "Interactive dashboards, KPIs, DAX, Power Query, Business Intelligence",
  },

  {
    icon: <FaFileExcel size={55} />,
    title: "Excel",
    level: "Advanced",
    description:
      "Pivot Tables, Lookup Functions, Charts, Data Cleaning",
  },

  {
    icon: <FaDatabase size={55} />,
    title: "SQL",
    level: "Intermediate",
    description:
      "Joins, Aggregations, Window Functions",
  },

  {
    icon: <FaPython size={55} />,
    title: "Python",
    level: "Intermediate",
    description:
      "Pandas, NumPy, EDA, Data Cleaning, Data Visualization",
  },

  {
    icon: <FaChartPie size={55} />,
    title: "Tableau",
    level: "Intermediate",
    description:
      "Dashboards, Storytelling, Data Visualization",
  },

  {
    icon: <FaRobot size={55} />,
    title: "AI Tools",
    level: "Advanced",
    description:
      "ChatGPT, Claude, Gemini, NotebookLM",
  },
];

function Skills() {
  return (
    <section
      id="skills"
      className="bg-slate-950 text-white py-28"
    >
      <div className="max-w-7xl mx-auto px-8">

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-5xl font-bold text-center">
            Technical Skills
          </h2>

          <p className="text-center text-slate-400 mt-4">
            Technologies and tools I use to solve business problems.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-20">

          {skills.map((skill) => (

            <motion.div
              key={skill.title}
              whileHover={{
                y: -10,
                scale: 1.03,
              }}
              className="bg-slate-900 border border-slate-700 rounded-3xl p-8 hover:border-cyan-400 hover:shadow-xl hover:shadow-cyan-500/20 transition-all duration-300"
            >

              <div className="text-cyan-400">
                {skill.icon}
              </div>

              <h3 className="text-2xl font-bold mt-6">
                {skill.title}
              </h3>

              <p className="text-cyan-400 mt-2">
                {skill.level}
              </p>

              <p className="text-slate-400 mt-5 leading-7">
                {skill.description}
              </p>

            </motion.div>

          ))}

        </div>

      </div>
    </section>
  );
}

export default Skills;