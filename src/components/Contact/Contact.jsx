import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";
import {
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaPhone,
  FaMapMarkerAlt,
} from "react-icons/fa";

function Contact() {
  const form = useRef();

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  const sendEmail = (e) => {
    e.preventDefault();

    setLoading(true);
    setStatus("");

    emailjs
      .sendForm(
        "service_j7f6cig",
        "template_db9q8es",
        form.current,
        "CmVOca8yZQ9bL9Elg"
      )
      .then(() => {
        setLoading(false);
        setStatus("success");
        form.current.reset();

        setTimeout(() => {
          setStatus("");
        }, 3000);
      })
      .catch((error) => {
        console.error(error);

        setLoading(false);
        setStatus("error");

        setTimeout(() => {
          setStatus("");
        }, 3000);
      });
  };

  return (
    <section id="contact" className="bg-slate-950 text-white py-28">
      <div className="max-w-7xl mx-auto px-8">
        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-5xl font-bold">Let's Connect</h2>

          <p className="text-slate-400 mt-4">
            I'm actively looking for Data Analyst opportunities.
            Feel free to reach out!
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 mt-20">
          {/* Left Side */}

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="flex items-center gap-5">
              <FaEnvelope className="text-cyan-400 text-2xl" />

              <div>
                <h3 className="font-semibold">Email</h3>

                <a
                  href="mailto:bhurendra31@gmail.com"
                  className="text-slate-400 hover:text-cyan-400"
                >
                  bhurendra31@gmail.com
                </a>
              </div>
            </div>

            <div className="flex items-center gap-5">
              <FaPhone className="text-cyan-400 text-2xl" />

              <div>
                <h3 className="font-semibold">Phone</h3>

                <p className="text-slate-400">
                  +91 9798690551
                </p>
              </div>
            </div>

            <div className="flex items-center gap-5">
              <FaMapMarkerAlt className="text-cyan-400 text-2xl" />

              <div>
                <h3 className="font-semibold">Location</h3>

                <p className="text-slate-400">
                  New Delhi, India
                </p>
              </div>
            </div>

            <div className="flex gap-5 pt-5">
              <a
                href="https://github.com/bhurendra31"
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 bg-slate-900 rounded-xl hover:bg-cyan-400 hover:text-black transition"
              >
                <FaGithub size={24} />
              </a>

              <a
                href="https://www.linkedin.com/in/bhurendra-dataanalyst/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 bg-slate-900 rounded-xl hover:bg-cyan-400 hover:text-black transition"
              >
                <FaLinkedin size={24} />
              </a>
            </div>
          </motion.div>

          {/* Right Side */}

          <motion.form
            ref={form}
            onSubmit={sendEmail}
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <input
              type="text"
              name="from_name"
              placeholder="Your Name"
              required
              className="w-full bg-slate-900 border border-slate-700 rounded-xl p-4 outline-none focus:border-cyan-400"
            />

            <input
              type="email"
              name="from_email"
              placeholder="Your Email"
              required
              className="w-full bg-slate-900 border border-slate-700 rounded-xl p-4 outline-none focus:border-cyan-400"
            />

            <input
              type="text"
              name="subject"
              placeholder="Subject"
              required
              className="w-full bg-slate-900 border border-slate-700 rounded-xl p-4 outline-none focus:border-cyan-400"
            />

            <textarea
              rows="6"
              name="message"
              placeholder="Your Message"
              required
              className="w-full bg-slate-900 border border-slate-700 rounded-xl p-4 outline-none focus:border-cyan-400"
            ></textarea>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-cyan-400 text-black py-4 rounded-xl font-bold hover:scale-105 transition disabled:opacity-60"
            >
              {loading ? "Sending..." : "Send Message"}
            </button>

            {status === "success" && (
              <div className="bg-green-500/20 border border-green-500 text-green-400 rounded-xl p-4">
                ✅ Message sent successfully!
              </div>
            )}

            {status === "error" && (
              <div className="bg-red-500/20 border border-red-500 text-red-400 rounded-xl p-4">
                ❌ Failed to send message. Please try again.
              </div>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
}

export default Contact;