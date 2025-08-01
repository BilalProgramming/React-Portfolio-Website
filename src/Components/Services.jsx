import { FaCode, FaSearch, FaPaintBrush, FaChartLine } from "react-icons/fa";
import { motion } from "framer-motion";
const Services = () => {
    const services=[
        {label:"Web Development",icon:"🌐",discription:" Creating responsive and interactive websites."},
     {label:"SEO Optimization",icon:"🔍",discription:" Improving your website’s visibility on search engines."},
    {label:"Graphic Design",icon:"🎨",discription:"Designing eye-catching graphics and visual content."},
     {label:"Digital Marketing",icon:" 📈",discription:" Strategies to enhance your online presence and reach."},


    ]
  return (
    <section id="services" className="flex flex-col  bg-gray-300 dark:bg-black items-center justify-center px-4 py-20 border dark:border-white/10 border-black/10 dark:bg-gradient-to-b dark:from-gray-900 dark:to-black transition-colors duration-300">
     <div className="max-w-6xl text-center mx-auto">
         <motion.h2 
         initial={{opacity:0,y:30}}
         whileInView={{opacity:1,y:0}}
         transition={{duration:0.6}}
         viewport={{once:true}}
         className="text-4xl md:text-5xl font-bold text-center dark:text-white text-black  transition-transform duration-500 transform hover:scale-105 mb-16">
        Our <span className="bg-text">Services</span>
      </motion.h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10  ">
        {services.map((service,index)=>(
        <motion.div 
        initial={{opacity:0,y:20}}
        whileInView={{opacity:1,y:0}}
        transition={{duration:0.6,delay:index*0.15}}
        viewport={{once:true}}
        className="service-card bg-white/80 dark:bg-gray-800 rounded-lg shadow-lg p-6 text-center border border-gray-700 hover:shadow-2xl hover:trasnalte-y-1 duration-300">
          <div className="text-5xl mb-4 transition-transform duration-300 transform hover:scale-110">
            {service.icon}
          </div>
          <h3 className="text-2xl font-semibold mb-2 transition-colors duration-300 text-blue-800 dark:text-white  hover:text-blue-900 dark:hover:text-blue-500">
            {service.label}
          </h3>
          <p className="text-black dark:text-gray-400">{service.discription}</p>
        </motion.div>
          
        ))}
      </div>
     </div>
    </section>
  )
}

export default Services
