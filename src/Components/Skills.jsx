
import {
  RiComputerLine,
  RiReactjsLine,
  RiCodeLine,
  RiWindowLine,
  RiCss3Line,
  RiServerLine,
  RiNodejsLine,
  RiCodeSSlashLine,
  RiDatabase2Line,
  RiCloudLine,
  RiToolsLine,
  RiGitBranchLine,
  RiCodeBoxLine,
  RiCloudLine as RiCloudLine2,
  RiPencilRuler2Line
} from "react-icons/ri";
import { FaLaravel } from "react-icons/fa";
import { motion } from "framer-motion";

const skillCategories = [
  {
    title: 'Frontend Development',
    icon: <RiComputerLine size={24} className="text-indigo-600" />,
    skills: [
      { name: 'React', level: 50, icon: <RiReactjsLine size={18} /> },
      { name: 'TypeScript', level: 40, icon: <RiCodeLine size={18} /> },
      { name: 'Next.js', level: 40, icon: <RiWindowLine size={18} /> },
      { name: 'Tailwind CSS', level: 50, icon: <RiCss3Line size={18} /> },
    ]
  },
  {
    title: 'Backend Development',
    icon: <RiServerLine size={24} className="text-indigo-600" />,
    skills: [
      { name: 'Laravel', level: 99.9, icon: <FaLaravel size={18} /> },
      { name: 'Python', level: 40, icon: <RiCodeSSlashLine size={18} /> },
      { name: 'Database', level: 100, icon: <RiDatabase2Line size={18} /> },
      { name: 'APIs', level: 88, icon: <RiCloudLine size={18} /> },
    ]
  },
  {
    title: 'Tools & Others',
    icon: <RiToolsLine size={24} className="text-indigo-600" />,
    skills: [
      { name: 'Git', level: 90, icon: <RiGitBranchLine size={18} /> },
      { name: 'Docker', level: 85, icon: <RiCodeBoxLine size={18} /> },
      { name: 'AWS', level: 90, icon: <RiCloudLine2 size={18} /> },
      { name: 'Figma', level: 50, icon: <RiPencilRuler2Line size={18} /> },
    ]
  }
];
const Skills = () => {
  return (
    <section className="flex-1 px-6 py-20 bg-gray-300 dark:bg-black border dark:border-white/10 border-black/10 overflow-x-hidden transition-colors duration-300">
      <div className="max-w-6xl mx-auto text-center relative bg-[url('https://techakim.com/sam/tg/7268/li/imgs/bg-portfolio.jpg')] bg-cover bg-no-repeat rounded-xl py-20 px-4">

        {/* Decorative Blobs */}
        <div className="absolute md:-top-24 md:-right-42 sm:-right-[7rem] -right-[1rem] top-0 opacity-30 w-[15%] h-[20%] bg-gradient-to-br from-purple-500 to-pink-500 rounded-full blur-3xl"></div>
        <div className="absolute md:-left-[45%] sm:-left-[42%] -left-[40%] opacity-10 w-[50%] h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full blur-3xl"></div>

        {/* Section Heading */}
        <motion.h1
          className="xl:text-7xl lg:text-6xl md:text-5xl text-4xl font-bold text-black dark:text-white mb-6 -mt-10"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Skills & <span className="bg-text">Expertise</span>
        </motion.h1>

        <motion.p
          className="text-gray-300 mb-12 max-w-xl mx-auto leading-relaxed"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          I'm constantly learning and improving my skills to stay current with the latest technologies and best practices in web development.
        </motion.p>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 md:gap-8 gap-10 ">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              className="bg-gray-100 dark:bg-[#111] border darK:border-white/10 border-black/10 rounded-xl p-4 md:p-6 shadow-xl transition dark:hover:border-indigo-500/40 "
              
            >
              <div className="flex items-center gap-2 mb-4 text-black dark:text-white/70 font-semibold text-lg">
                {category.icon}
                <span>{category.title}</span>
              </div>

              <div className="space-y-5">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skill.name} className="space-y-1">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-black dark:text-white/60">
                        {skill.icon}
                        <span className="font-medium">{skill.name}</span>
                      </div>
                      <span className="text-sm text-black/80  dark:text-white/80">{skill.level}%</span>
                    </div>

                    <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                      <motion.div
                        className="h-2 rounded-full bg-blue-700/80 dark:bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 shadow-md"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        transition={{ duration: 1, delay: skillIndex * 0.15 }}
                        viewport={{ once: true }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
