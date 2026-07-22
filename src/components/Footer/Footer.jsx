import { FaGithub, FaLinkedin, FaArrowUp } from "react-icons/fa";

function Footer() {
  const scrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="bg-slate-900 border-t border-slate-800 text-white">

      <div className="max-w-7xl mx-auto px-8 py-16">

        <div className="grid md:grid-cols-3 gap-10">

          {/* About */}

          <div>
            <h2 className="text-2xl font-bold text-cyan-400">
              Bhurendra Kumar Sah
            </h2>

            <p className="text-slate-400 mt-5 leading-7">
              AI-Powered Data Analyst passionate about transforming
              data into meaningful business insights using Power BI,
              SQL, Python, Excel, Tableau, and AI tools.
            </p>
          </div>

          {/* Quick Links */}

          <div>

            <h3 className="text-xl font-semibold mb-5">
              Quick Links
            </h3>

            <ul className="space-y-3">

              <li>
                <a href="#about" className="hover:text-cyan-400">
                  About
                </a>
              </li>

              <li>
                <a href="#skills" className="hover:text-cyan-400">
                  Skills
                </a>
              </li>

              <li>
                <a href="#projects" className="hover:text-cyan-400">
                  Projects
                </a>
              </li>

              <li>
                <a href="#certificates" className="hover:text-cyan-400">
                  Certifications
                </a>
              </li>

              <li>
                <a href="#contact" className="hover:text-cyan-400">
                  Contact
                </a>
              </li>

            </ul>

          </div>

          {/* Social */}

          <div>

            <h3 className="text-xl font-semibold mb-5">
              Connect
            </h3>

            <div className="flex gap-4">

              <a
                href="https://github.com/bhurendra31"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-slate-800 p-4 rounded-xl hover:bg-cyan-400 hover:text-black transition"
              >
                <FaGithub size={22} />
              </a>

              <a
                href="https://www.linkedin.com/in/bhurendra-dataanalyst/"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-slate-800 p-4 rounded-xl hover:bg-cyan-400 hover:text-black transition"
              >
                <FaLinkedin size={22} />
              </a>

            </div>

            <button
              onClick={scrollTop}
              className="mt-10 bg-cyan-400 text-black px-6 py-3 rounded-xl flex items-center gap-2 hover:scale-105 transition"
            >
              <FaArrowUp />
              Back to Top
            </button>

          </div>

        </div>

        <div className="border-t border-slate-700 mt-12 pt-8 text-center text-slate-500">

          © {new Date().getFullYear()} Bhurendra Kumar Sah.
          All Rights Reserved.

        </div>

      </div>

    </footer>
  );
}

export default Footer;