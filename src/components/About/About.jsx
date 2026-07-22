import { motion } from "framer-motion";
import CounterCard from "../UI/CounterCard";

function About() {
  return (
    <section
      id="about"
      className="bg-slate-900 text-white py-28"
    >
      <div className="max-w-7xl mx-auto px-8">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-5xl font-bold text-center">
            About Me
          </h2>

          <p className="text-center text-slate-400 mt-4">
            My journey from Software Development to AI-Powered Data Analytics
          </p>
        </motion.div>

        {/* About Content */}

        <motion.div
          className="max-w-4xl mx-auto mt-20"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h3 className="text-3xl font-bold text-cyan-400 mb-6">
            AI-Powered Data Analyst
          </h3>

          <p className="text-slate-300 leading-8 text-lg">
            I am an aspiring AI-Powered Data Analyst with a background in
            Information Technology. My journey started with software
            development, where I gained experience in application
            development, databases, and problem-solving.

            <br />
            <br />

            Today, I use that technical foundation to analyze datasets,
            build interactive dashboards, automate reporting, and generate
            meaningful business insights using Power BI, SQL, Python,
            Excel, Tableau, and AI-powered tools.
          </p>

          <a
            href="https://drive.google.com/file/d/1spjuZIXO_zJlHwIuiUohJvDjFbBmjJ3H/view?usp=drive_link"
            download
            className="inline-block mt-10 bg-cyan-400 text-black px-8 py-3 rounded-xl font-semibold hover:scale-105 transition duration-300"
          >
            Download Resume
          </a>
        </motion.div>

        {/* Statistics */}

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-20">

          <CounterCard
            end={5}
            suffix="+"
            label="Projects"
          />

          <CounterCard
            end={10}
            suffix="+"
            label="Certifications"
          />

          <CounterCard
            end={8}
            suffix="+"
            label="Analytics Tools"
          />

          <CounterCard
            end={100}
            suffix="%"
            label="Learning Commitment"
          />

        </div>

      </div>
    </section>
  );
}

export default About;