import { motion } from "framer-motion";
import { FaHtml5, FaCss3Alt, FaReact, FaBootstrap } from "react-icons/fa";
import { SiTailwindcss } from "react-icons/si";

const Skills = () => {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={{
        hidden: {
          scale: 0.8,
          opacity: 0,
        },
        visible: {
          scale: 1,
          opacity: 1,
          transition: {
            delay: 2.0,
          },
        },
      }}
    >
      <div className="w-full pb-32">
        <div className="mx-auto flex flex-col justify-center">
          <p className="font-bold text-blue-900 pb-4 text-center">Skills</p>

          <ul className="flex justify-start items-center flex-row gap-8 flex-wrap mb-2 bg-blue-50 p-8 rounded-2xl">
            <span className="text-blue-500 text-2xl w-full text-center md:w-fit">
              Frontend
            </span>

            <li className="text-xl font-bold flex justify-center items-center flex-col">
              <FaReact size="40px" />
              React
            </li>
            <li className="text-xl font-bold flex justify-center items-center flex-col">
              HTML
              <FaHtml5 size="40px" />
            </li>
            <li className="text-xl font-bold flex justify-center items-center flex-col">
              CSS
              <FaCss3Alt size="40px" />
            </li>
            <li className="text-xl font-bold flex justify-center items-center flex-col">
              Tailwind CSS
              <SiTailwindcss size="40px" />
            </li>
          </ul>
        </div>
      </div>
    </motion.div>
  );
};

export default Skills;
