import { useEffect, useState } from "react";
import { ModeToggle } from "./mode-toggle";
import { Menu,X } from "lucide-react";
import { AnimatePresence, cubicBezier,motion} from "framer-motion";
const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileToggle,setMobileToggle]=useState(false)
  const [isActive,setIsActive]=useState("#")

  const navLinks=[
    {name:"About",href:"#about"},
    {name:"Projects",href:"#projects"},
    {name:"Services",href:"#services"},
    {name:"Contact",href:"#contact"}
  ]

  const menuVariants={
    hidden:{ opacity:0,y:-20,transition:{duration:0.2,ease: cubicBezier(0.25, 0.1, 0.25, 1)}},
    visible:{opacity:1,y:0,transition:{duration:0.3,ease:cubicBezier(0.25, 0.1, 0.25, 1), staggerChildren: 0.1}},
    exit:{opacity:0,y:-20, transition: { duration: 0.2, ease: cubicBezier(0.42, 0, 1, 1)}

  }
}
  // const menuItemsVariants={
  //   hidden:{opacity:0,y:-10},
  //   visible:{opacity:1,y:0}

  // }

  // Scroll logic to add blur/bg after user scrolls
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 w-full  z-50 transition-all duration-300 ease-in-out ${
        scrolled
          ? "bg-white/70 dark:bg-[#0f172a]/70 backdrop-blur-md border border-black/10 shadow-md  dark:border-white/10"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-screen-xl mx-auto flex justify-between items-center px-4 py-4">
        {/* Logo / Brand */}
       <div className="flex items-center  gap-2">
         <h1 className="text-xl md:text-3xl font-bold dark:text-white text-gray-800  ">
          My Portfolio
          
        </h1>
        <p className=" h-3 w-3 bg-green-400 animate-ping rounded-full shadow-md mt-2"></p>
       </div>

        {/* desktop Navigation Links */}
        <ul className="hidden md:flex items-center space-x-8   text-base mt-3 font-semibold text-gray-900 dark:text-gray-300 ">
          
          {navLinks.map((item)=>
          
          (
         
            <button onClick={()=>setIsActive(item.href)}>
              <a href={item.href} className={`pb-1  border-b-2 transition-colors duration-300 ${item.href===isActive?"text-[#02AF99] border-[#02AF99]": "text-slate-700 hover:text-[#02AF99] border-transparent hover:border-[#02AF99] dark:text-slate-300 dark:hover:text-[#02AF99]"}`}>{item.name}</a>
              </button>
          ))}
          <li>
            <ModeToggle  />
          </li>
        </ul>

        {/* mobile menu toggle */}
        <div className="md:hidden flex gap-2 ">
          <ModeToggle />
          <button onClick={()=>setMobileToggle(!mobileToggle)} className=" text-3xl cursor-pointer hover:text-gray-900 dark:hover:text-gray-100 transition duration-300"><Menu size={28} /></button>

        </div>

        {/* mobile menu */}
        {
          <AnimatePresence>
            {mobileToggle &&(
             <motion.div
             variants={menuVariants}
             initial="hidden"
             animate="visible"
             exit="exit"
             className="md:hidden  fixed top-0 left-0 w-full h-screen bg-gray-300 dark:bg-black/70 backdrop-blur-xl z-50"
             >

              <div className="max-w-7xl mx-auto items-center justify-between">

                <div>
                 <h1 className="text-2xl md:text-3xl font-bold dark:text-white text-black text-center mt-2"> My Portfolio</h1>
                 <button onClick={()=>setMobileToggle(!mobileToggle)} className="flex justify-end cursor-pointer ml-2 -mt-8"><X size={28}/></button>
                </div>

                 

                </div>
              
                <nav className="flex flex-col space-y-7 mt-24 px-6 gap-6 items-center">
                  {navLinks.map((item)=>(
                    <a href={item.href} onClick={()=>setMobileToggle(!mobileToggle)} className="text-xl font-semibold">{item.name}</a>
                  ))}
                </nav>

            

             </motion.div>
            )}
          </AnimatePresence>
        }
      </div>
    </nav>
  );
};

export default Navbar;
