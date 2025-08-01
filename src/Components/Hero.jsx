
import { TypeAnimation } from 'react-type-animation';
import { motion } from "framer-motion";
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment } from '@react-three/drei';
import Cube from './Cube'; // adjust path if needed
const Hero = () => {
  return (
    <section className="flex  items-center justify-center px-4 md:px-10 py-20 dark:bg-black/30 bg-gray-300 backdrop-blur-md border border-black/10 dark:border-white/10 overflow-x-hidden transition-colors duration-300">
      <motion.div
      initial={{opacity:0 ,y:40}}
      animate={{opacity:1 ,y:0}}
      transition={{duration:0.6}}
        className="w-full p-6 container mx-auto relative  dark:bg-[url('https://techakim.com/sam/tg/7268/li/imgs/bg-portfolio.jpg')] dark:bg-cover dark:bg-no-repeat py-20 rounded-xl shadow-lg"
      >
        {/* Decorative gradients */}
        <div className="absolute md:-top-24 md:-right-42 sm:-right-[7rem] -right-[1rem] top-0 opacity-30 w-[15%] h-[20%] dark:bg-gradient-to-br from-purple-500 to-pink-500 rounded-full blur-3xl"></div>
        <div className="absolute md:-left-[45%] sm:-left-[42%] -left-[40%] opacity-10 w-[50%] h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full blur-3xl"></div>

        <div className="w-[90%] mx-auto h-full flex flex-col lg:flex-row justify-between items-center gap-10">
          {/* Left Content */}
          <div className=" text-black dark:text-white flex flex-col gap-4 max-w-2xl">
            <motion.h1
            initial={{opacity:0,y:-20}}
            animate={{opacity:1,y:0}}
            transition={{duration:0.6,ease:"easeOut"}}
             className="text-4xl md:text-5xl lg:text-6xl font-bold drop-shadow-xl">
              Hi there, I am
            </motion.h1>
            <motion.h1   
             initial={{opacity:0,y:-20}}
            animate={{opacity:1,y:0}}
            transition={{duration:0.6,ease:"easeOut"}}        
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-blue-800 dark:bg-gradient-to-r dark:from-pink-500 dark:to-purple-500  dark:bg-clip-text dark:text-transparent  animate-[pulse_5s_infinite] opacity-90 dark:opacity-60">
              Shahrukh
            </motion.h1>
            <h2 className="text-xl md:text-2xl text-blue-800 dark:text-pink-400 mt-2">
  <TypeAnimation
    sequence={[
      'Web Developer',
      1500,
      'DevOps Engineer',
      1500,
      'Backend Expert',
      1500,
      'Team Lead @ Diligent Creators',
      1500
    ]}
    wrapper="span"
    speed={50}
    repeat={Infinity}
  />
</h2>

            <p className="text-lg md:text-xl leading-relaxed  text-black dark:text-gray-200">
              CEO of <span className="font-semibold">Diligent  Creators</span> and an experienced web developer with 20+ years of expertise in <strong>Laravel</strong>, <strong>NestJS</strong>, <strong>PHP</strong>, <strong>DevOps</strong>, and frontend technologies.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mt-4">
              <motion.button 
                 whileHover={{scale:1.05}}
             whileTap={{scale:0.95}}
                transition={{type:"spring",stiffness:300}}
               className="px-6 py-3 text-lg font-medium text-white bg-blue-800 dark:bg-gradient-to-r from-purple-500 to-pink-500 rounded-md shadow hover:scale-105 transition-transform">
                <a
                href="#contact"
               
              >
                Contact Me
              </a>
              </motion.button>
             <motion.button
             whileHover={{scale:1.05}}
             whileTap={{scale:0.95}}
             transition={{type:"spring",stiffness:300}}
             className='px-6 py-3 text-lg font-medium text-black dark:text-white border border-black dark:border-white rounded-md hover:bg-black dark:hover:bg-white hover:text-white dark:hover:text-black transition-all'>
              <a
                href="#projects"
                className=""
              >
                View Projects
              </a>
              </motion.button> 
            </div>
          </div>

          {/* Right Side Image or Illustration can go here */}
    <div className="hidden lg:block w-[400px] h-[400px] relative">
  <div className="absolute w-72 h-72 dark:bg-gradient-to-tr from-purple-500 via-pink-500 to-yellow-500 rounded-full blur-3xl opacity-30 animate-pulse z-0"></div>
  <Canvas camera={{ position: [2.5, 2, 3] }}>
    <ambientLight intensity={0.7} />
    <directionalLight position={[5, 5, 5]} intensity={1.2} />
    <Cube /> {/* import from your R3F component */}
    <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={2} />
    <Environment preset="sunset" />
  </Canvas>
</div>

        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
