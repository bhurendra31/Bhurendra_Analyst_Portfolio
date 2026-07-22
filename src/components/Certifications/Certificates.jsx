import { motion } from "framer-motion";
import { FaAward, FaExternalLinkAlt } from "react-icons/fa";
import { certificates } from "../../data/certificates";

function Certificates() {
  return (
    <section
      id="certificates"
      className="bg-slate-950 text-white py-28"
    >
      <div className="max-w-7xl mx-auto px-8">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-5xl font-bold">
            Certifications
          </h2>

          <p className="text-slate-400 mt-4">
            Certifications and workshops that strengthened my skills in
            Data Analytics and AI.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-20">

          {certificates.map((cert, index) => (

            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                delay: index * 0.15,
              }}
              whileHover={{
                y: -10,
                scale: 1.03,
              }}
              className="bg-slate-900 rounded-3xl p-8 border border-slate-700 hover:border-cyan-400 hover:shadow-xl hover:shadow-cyan-500/20 transition-all duration-300"
            >
              <FaAward
                size={45}
                className="text-cyan-400"
              />

              <h3 className="text-2xl font-bold mt-6">
                {cert.title}
              </h3>

              <p className="text-cyan-400 mt-2">
                {cert.issuer}
              </p>

              <p className="text-slate-500 mt-2">
                {cert.year}
              </p>

              <p className="text-slate-400 mt-6 leading-7">
                {cert.description}
              </p>

              <a
                href={cert.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-8 text-cyan-400 hover:text-cyan-300"
              >
                View Credential
                <FaExternalLinkAlt size={13} />
              </a>

            </motion.div>

          ))}

        </div>

      </div>
    </section>
  );
}

export default Certificates;