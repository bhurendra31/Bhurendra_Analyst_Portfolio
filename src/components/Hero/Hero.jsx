import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import SocialLinks from "./SocialLinks";
import profile from "../../assets/images/profile.jpg";

function Hero() {
    return (
        <section
            id="home"
            className="min-h-screen bg-slate-950 text-white flex items-center pt-24"
        >
            <div className="max-w-7xl mx-auto px-8 w-full">
                <div className="grid md:grid-cols-2 gap-8 items-center">
                    {/* Left Section */}

                    <motion.div
                        initial={{ opacity: 0, x: -60 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >

                        <p className="text-cyan-400 text-xl mb-3">
                            👋 Hello, I'm
                        </p>

                        <h1 className="text-5xl md:text-7xl font-bold leading-tight">
                            Bhurendra
                            <br />
                            Kumar Sah
                        </h1>

                        <TypeAnimation
                            sequence={[
                                "AI-Powered Data Analyst",
                                2000,
                                "Power BI Developer",
                                2000,
                                "SQL Analyst",
                                2000,
                                "Python Data Analyst",
                                2000,
                            ]}
                            wrapper="h2"
                            speed={50}
                            repeat={Infinity}
                            className="text-3xl text-cyan-400 mt-6 font-semibold"
                        />

                        <p className="text-slate-400 mt-6 text-lg leading-8 max-w-xl">
                            Passionate about transforming raw data into actionable business
                            insights using Power BI, SQL, Python, Excel, Tableau and AI tools.
                        </p>

                        <div className="flex gap-5 mt-10">

                            <button
                                onClick={() =>
                                    document.getElementById("projects")?.scrollIntoView({
                                        behavior: "smooth",
                                    })
                                }
                                className="bg-cyan-400 text-black px-8 py-3 rounded-xl font-semibold hover:scale-105 transition"
                            >
                                View Projects
                            </button>

                            <a
                                href="https://drive.google.com/file/d/1spjuZIXO_zJlHwIuiUohJvDjFbBmjJ3H/view?usp=sharing"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="border border-cyan-400 px-8 py-3 rounded-xl hover:bg-cyan-400 hover:text-black transition inline-flex items-center justify-center"
                            >
                                View Resume
                            </a>

                        </div>


                        <div className="mt-8 mb-12">
                            <SocialLinks />
                        </div>

                    </motion.div>

                    {/* Right Section */}

                    <motion.div
                        className="flex justify-center"
                        initial={{ opacity: 0, scale: 0.7 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8 }}
                    >

                        <div className="relative">

                            <div className="absolute inset-0 rounded-full bg-cyan-400 blur-3xl opacity-30"></div>

                            <div className="relative w-96 h-96 rounded-full overflow-hidden border-4 border-cyan-400 shadow-2xl">

                                <img
                                    src={profile}
                                    alt="Profile"
                                    className="w-full h-full object-cover object-top scale-110"
                                />

                            </div>

                        </div>

                    </motion.div>

                </div>

            </div>
        </section>
    );
}

export default Hero;