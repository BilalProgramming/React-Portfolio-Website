import { motion } from "framer-motion";
import { FaXTwitter } from "react-icons/fa6";

const About = () => {
  return (
    <section
      id="about"
      className="flex  items-center justify-center px-4 md:px-10 py-20    bg-gray-300  dark:bg-black/30 backdrop-blur-md border-black/10 dark:border-white/10 transition-colors duration-300"
    >
      <motion.div
      initial={{opacity:0,y:-50}}
      animate={{opacity:1,y:0}}
      transition={{duration:0.6}}
       className="w-full mx-auto sm:px-6 lg:px-8 max-w-6xl relative bg-[url('https://techakim.com/sam/tg/7268/li/imgs/bg-portfolio.jpg')] object-cover bg-no-repeat rounded-xl shadow-xl py-10">
        {/* Blobs */}
        <div className="absolute md:-top-24 md:-right-42 sm:-right-[7rem] -right-[1rem] top-0 opacity-30 w-[15%] h-[20%] bg-gradient-to-br from-purple-500 to-pink-500 rounded-full blur-3xl"></div>
        <div className="absolute md:-left-[45%] sm:-left-[42%] -left-[40%] opacity-10 w-[50%] h-full my-auto bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full blur-3xl"></div>

        <motion.h1 
        initial={{opacity:0,y:20}}
        animate={{opacity:1,y:0}}
        transition={{duration:0.6}}
        className="text-4xl md:text-5xl lg:text-6xl font-bold text-black dark:text-white mb-16 text-center">
          About <span className=" bg-text">Me</span> 
        </motion.h1>

        <div 

        className="grid items-center grid-cols-1 md:grid-cols-2 gap-16 p-6">
          {/* Text Content */}
          <div className="selection:bg-green-600">
            <h2 className="text-3xl font-bold leading-tight text-black dark:text-white sm:text-4xl lg:text-5xl">
              Hey 👋 I am
              <br className="block" />
              <span className="bg-gradient-to-r text-blue-800 dark:from-pink-500 to-purple-500 bg-clip-text dark:text-transparent">Shahrukh</span>
            </h2>
            <p className="text-black dark:text-gray-300 leading-relaxed mt-4">
            Hi there! I'm <strong>Shahrukh A. Khan (Shaz3e)</strong>, a passionate <strong>Web Designer/Developer</strong> based in <strong>Karachi, Pakistan</strong>. 
            </p>

            <p className="text-black dark:text-gray-300 leading-relaxed mt-4">
                Beyond code, I enjoy gaming, cooking (still improving!), and spending quality time with friends and family.
            </p>
         <p className="text-black dark:text-gray-300 leading-relaxed mt-4">
  I'm the <strong>Co-Founder & CEO of Diligent Creators</strong> — a digital studio established in 2000, dedicated to building modern, high-performance web solutions.
</p>


            <p className="text-black dark:text-gray-300 leading-relaxed mt-4">
              {/* <span className="relative inline-block"> */}
                {/* <span className="absolute inline-block w-full bottom-0.5 h-2 bg-yellow-300 dark:bg-gray-900"></span> */}
                <span className="relative"> I love sharing ideas and tech updates. Catch me on{" "}</span>
              <a
                target="_blank"
                rel="noopener noreferrer"
                href="https://x.com/shaz3e"
                className="text-black dark:text-sky-500 inline-flex mt-4 gap-1 items-center hover:underline hover:text-gray-900 dark:hover:text-pink-400"
              >
                <FaXTwitter  className="text-lg"  /> @shaz3e
              </a>
            </p>
          </div>

          {/* Image */}
          <div>
            <img
              className="w-full max-w-sm md:max-w-full mx-auto rounded-2xl hover:scale-105 transition-transform duration-300 shadow-lg object-cover"
              src="https://media-mct1-2.cdn.whatsapp.net/v/t61.24694-24/442427631_7803985203023067_292781318617329803_n.jpg?ccb=11-4&oh=01_Q5Aa2AECYYJ8VVNM56BSG-VRxDjYX31plpcRR0xtXd_B8nzCgA&oe=6895BBA2&_nc_sid=5e03e0&_nc_cat=107"
              alt="Shahrukh A. Khan"
            />
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default About;
