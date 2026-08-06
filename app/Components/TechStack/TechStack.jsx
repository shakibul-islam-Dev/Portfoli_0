"use client";
import { motion } from "framer-motion";
import Html5Icon from "../ReactSvg/Html5Icon";
import Css3Icon from "../ReactSvg/Css3Icon";
import TailWindIcon from "../ReactSvg/TailWindIcon";
import ReactIcon from "../ReactSvg/ReactIcon";
import Nextjs from "../ReactSvg/Nextjs";
import NodejsIcon from "../ReactSvg/NodejsIcon";
import ExpressIcon from "../ReactSvg/ExpressIcon";
import GithubIcon from "../ReactSvg/GithubIcon";
import JavaScriptIcon from "../ReactSvg/JavaScriptIcon";
import MongoDbIcon from "../ReactSvg/MongoDb";

const techData = [
  { icon: <Html5Icon />, name: "HTML5" },
  { icon: <Css3Icon />, name: "CSS3" },
  { icon: <TailWindIcon />, name: "Tailwind" },
  { icon: <JavaScriptIcon />, name: "JavaScript" },
  { icon: <ReactIcon />, name: "React" },
  { icon: <Nextjs />, name: "Next.js" },
  { icon: <NodejsIcon />, name: "Node.js" },
  { icon: <ExpressIcon />, name: "Express" },
  { icon: <MongoDbIcon />, name: "MongoDB" },
  { icon: <GithubIcon />, name: "GitHub" },
];

const TechStack = () => {
  return (
    <section
      id="techstack"
      className="relative py-12 md:py-20 px-4 w-full max-w-5xl mx-auto"
    >
      <div className="text-center mb-10 md:mb-14">
        <span className="inline-flex items-center gap-3 text-xs md:text-sm font-semibold text-blue-600 uppercase tracking-widest mb-3">
          <span className="h-px w-8 bg-blue-600/60" />
          My Arsenal
          <span className="h-px w-8 bg-blue-600/60" />
        </span>
        <h2 className="font-heading text-3xl md:text-4xl font-bold text-zinc-900 mb-3">
          Tech Stack
        </h2>
        <p className="text-zinc-600 text-sm md:text-base max-w-md mx-auto">
          The tools I use every day to craft modern, high-performance web
          applications.
        </p>
        <div className="h-1 w-16 bg-linear-to-r from-blue-600 to-purple-600 mx-auto rounded-full mt-5" />
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 md:gap-5">
        {techData.map((tech, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
            whileHover={{ y: -6 }}
            className="group relative flex flex-col items-center justify-center py-6 md:py-8 px-4 bg-zinc-300 border border-zinc-400 rounded-2xl hover:border-blue-500/60 hover:shadow-xl hover:shadow-blue-500/10 transition-all duration-300"
          >
            <div className="absolute inset-x-6 top-0 h-px bg-linear-to-r from-transparent via-blue-500/0 to-transparent group-hover:via-blue-500/70 transition-all duration-500" />
            <div className="mb-4 scale-100 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300">
              {tech.icon}
            </div>
            <span className="text-zinc-700 group-hover:text-blue-600 font-semibold text-xs md:text-sm tracking-tight text-center transition-colors duration-300">
              {tech.name}
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default TechStack;
