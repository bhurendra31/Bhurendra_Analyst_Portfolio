import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

function SocialLinks() {
  return (
    <div className="flex gap-4 mt-8">
      <a
        href="https://github.com/bhurendra31"
        target="_blank"
        rel="noreferrer"
        className="p-3 rounded-xl bg-slate-900 hover:bg-cyan-400 hover:text-black transition-all"
      >
        <FaGithub size={22} />
      </a>

      <a
        href="https://www.linkedin.com/in/bhurendra-dataanalyst/"
        target="_blank"
        rel="noreferrer"
        className="p-3 rounded-xl bg-slate-900 hover:bg-cyan-400 hover:text-black transition-all"
      >
        <FaLinkedin size={22} />
      </a>

      <a
        href="https://mail.google.com/mail/?view=cm&fs=1&to=bhurendra31@gmail.com"
target="_blank"
rel="noopener noreferrer"
        className="p-3 rounded-xl bg-slate-900 hover:bg-cyan-400 hover:text-black transition-all"
      >
        <FaEnvelope size={22} />
      </a>
    </div>
  );
}

export default SocialLinks;