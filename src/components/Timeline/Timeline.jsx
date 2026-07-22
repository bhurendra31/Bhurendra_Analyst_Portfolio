import { motion } from "framer-motion";
import { timeline } from "../../data/timeline";

function Timeline() {
  return (
    <section
      id="timeline"
      className="bg-slate-900 text-white py-28"
    >
      <div className="max-w-5xl mx-auto px-8">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl font-bold">
            Education & Experience
          </h2>

          <p className="text-slate-400 mt-4">
            My learning journey and professional experience.
          </p>
        </motion.div>

        <div className="relative border-l-2 border-cyan-400">

          {timeline.map((item, index) => (

            <motion.div
              key={index}
              className="mb-16 ml-10"
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
            >

              <div className="absolute -left-[11px] w-5 h-5 rounded-full bg-cyan-400"></div>

              <span className="text-cyan-400 font-semibold">
                {item.year}
              </span>

              <h3 className="text-2xl font-bold mt-2">
                {item.title}
              </h3>

              <p className="text-slate-400 mt-2">
                {item.organization}
              </p>

              <p className="text-slate-300 mt-4 leading-7">
                {item.description}
              </p>

            </motion.div>

          ))}

        </div>

      </div>
    </section>
  );
}

export default Timeline;