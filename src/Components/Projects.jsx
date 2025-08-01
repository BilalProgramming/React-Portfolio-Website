import { useState } from "react";
import { motion } from "framer-motion";
const Projects = () => {
    const [activeFilter,setActiveFilter]=useState("all")
     const filters = [
    { id: 'all', label: 'All Projects' },
    { id: 'frontend', label: 'Frontend' },
    { id: 'backend', label: 'Backend' },
    { id: 'fullstack', label: 'Full Stack' }
  ];
     const projects = [
    {
      id: 1,
      title: 'E-Commerce Platform',
      description: 'A full-stack e-commerce solution with React, Node.js, and MongoDB. Features include user authentication, payment integration, and admin dashboard.',
      category: 'fullstack',
      technologies: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      image: 'https://readdy.ai/api/search-image?query=modern%20e-commerce%20website%20interface%20clean%20design%20product%20showcase%20shopping%20cart%20elegant%20layout%20professional%20look%20contemporary%20web%20design&width=600&height=400&seq=project-ecommerce-001&orientation=landscape',
      demoLink: '#',
      codeLink: '#'
    },
    {
      id: 2,
      title: 'Task Management App',
      description: 'A collaborative task management application with real-time updates, drag-and-drop functionality, and team collaboration features.',
      category: 'frontend',
      technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Socket.io'],
      image: 'https://readdy.ai/api/search-image?query=task%20management%20dashboard%20interface%20modern%20design%20clean%20layout%20productivity%20app%20kanban%20board%20elegant%20workspace%20contemporary%20ui%20design&width=600&height=400&seq=project-task-001&orientation=landscape',
      demoLink: '#',
      codeLink: '#'
    },
    {
      id: 3,
      title: 'Weather API Service',
      description: 'RESTful API service providing weather data with caching, rate limiting, and comprehensive documentation. Built with Node.js and Express.',
      category: 'backend',
      technologies: ['Node.js', 'Express', 'Redis', 'PostgreSQL'],
      image: 'https://readdy.ai/api/search-image?query=weather%20api%20dashboard%20interface%20data%20visualization%20charts%20graphs%20modern%20design%20clean%20layout%20professional%20look%20contemporary%20web%20service&width=600&height=400&seq=project-weather-001&orientation=landscape',
      demoLink: '#',
      codeLink: '#'
    },
    {
      id: 4,
      title: 'Social Media Dashboard',
      description: 'Analytics dashboard for social media management with data visualization, scheduling features, and performance tracking.',
      category: 'fullstack',
      technologies: ['Next.js', 'Chart.js', 'Prisma', 'PostgreSQL'],
      image: 'https://readdy.ai/api/search-image?query=social%20media%20analytics%20dashboard%20interface%20modern%20design%20charts%20graphs%20data%20visualization%20elegant%20layout%20professional%20look%20contemporary%20web%20design&width=600&height=400&seq=project-social-001&orientation=landscape',
      demoLink: '#',
      codeLink: '#'
    },
    {
      id: 5,
      title: 'Portfolio Website',
      description: 'A responsive portfolio website built with Next.js and Tailwind CSS, featuring smooth animations and modern design.',
      category: 'frontend',
      technologies: ['Next.js', 'Tailwind CSS', 'Framer Motion'],
      image: 'https://readdy.ai/api/search-image?query=portfolio%20website%20design%20modern%20interface%20clean%20layout%20professional%20showcase%20elegant%20design%20contemporary%20web%20presentation%20minimalist%20style&width=600&height=400&seq=project-portfolio-001&orientation=landscape',
      demoLink: '#',
      codeLink: '#'
    },
    {
      id: 6,
      title: 'Chat Application',
      description: 'Real-time chat application with private messaging, group chats, file sharing, and emoji support.',
      category: 'fullstack',
      technologies: ['React', 'Socket.io', 'Node.js', 'MongoDB'],
      image: 'https://readdy.ai/api/search-image?query=chat%20application%20interface%20modern%20design%20messaging%20app%20clean%20layout%20communication%20platform%20elegant%20design%20contemporary%20web%20interface&width=600&height=400&seq=project-chat-001&orientation=landscape',
      demoLink: '#',
      codeLink: '#'
    }
  ];
  const filteredProjects=activeFilter==="all"?
  projects:
  projects.filter((project)=>project.category==activeFilter)

  return (
    <section id="projects" className=" flex px-6 py-30 bg-gray-300 dark:bg-black items-center justify-center border dark:border-white/10 border-black/10 overflow-x-hidden transition-colors duration-300">
        <div className="max-w-5xl  mx-auto  relative bg-[url('https://techakim.com/sam/tg/7268/li/imgs/bg-portfolio.jpg')] bg-cover">
              <div class="absolute md:-top-24 md:-right-42 sm:-right-[7rem] -right-[1rem] top-0 opacity-30 w-[15%] h-[20%] gradiant rounded-full blur-3xl"></div>
    <div class="absolute md:-left-[45%] sm:-left-[42%] -left-[40%] opacity-10 w-[50%] h-full my-auto bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full blur-3xl"></div>
            <h1 className="xl:text-7xl lg:text-6xl md:text-5xl text-4xl font-semibold text-black dark:text-white  mb-4 text-center">Featured <span className="bg-text">Projects</span></h1>

            <p className="text-center mb-10">Here are some of my recent projects that showcase my skills and creativity. Each<br/> project demonstrates different aspects of modern web development.</p>

            <div className="flex flex-col md:flex-row gap-4 items-center justify-center mb-10">
                {filters.map((item)=>(
                    <button
                    onClick={()=>setActiveFilter(item.id)}
                     className={`px-6 py-3 rounded-full font-medium transition-all duration-300 whitespace-nowrap cursor-pointer ${
                  activeFilter === item.id
                    ? 'bg-indigo-600 text-white shadow-lg'
                    : 'bg-white text-gray-700 hover:bg-gray-100'
                }`}
                    >
                        {item.label}
                    </button>
                ))}

            </div>

            {/* projects cards */}
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 md: p-3 gap-6">
  {filteredProjects.map((project, index) => (
    <motion.div
  whileHover={{ scale: 1.05 }}
  transition={{ duration: 0.3 }}
     key={index} className="px-4 py-6 rounded-xl bg-black/80 dark:bg-[#2a2a3c] dark:hover:bg-[#323248] transition shadow-sm hover:shadow-lg w-full max-w-sm mx-auto">

      <img className="w-full h-40 object-cover rounded-md mx-auto" src={project.image} alt={project.title} />

      <div className="flex flex-col mt-3 text-white">
        <p className="text-sm font-semibold mb-1">{project.title}</p>
        <span className="text-xs font-light text-gray-300">{project.description}</span>
      </div>

      <div className="flex flex-wrap gap-2 mt-3">
        {project.technologies.map((technology, i) => (
          <span
            key={i}
            className="px-3 py-1 bg-blue-800/20 text-white text-xs rounded-full font-medium tracking-wide"
          >
            {technology}
          </span>
        ))}
      </div>

    </motion.div>
  ))}
</div>


        </div>
    </section>
        
  )
}

export default Projects
