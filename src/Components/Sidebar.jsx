import { User, Folder, Wrench, Mail } from "lucide-react";
const SideBar=()=>{
    const sideBarStyles="cursor-pointer flex items-center gap-3 px-4 py-2 rounded-lg transition-transform hover:scale-105 dark:hover:bg-white/10  duration-200"
    const sideBarItems=[
        {label:"About",icon:<User size={18} />,className:sideBarStyles,link:"about"},
        {label:"Projects",icon:<Folder size={18} />,className:sideBarStyles,link:"projects"},
        {label:"Services",icon:<Wrench size={18} />,className:sideBarStyles,link:"services"},
        {label:"Contact",icon:<Mail size={18} />,className:sideBarStyles,link:"contact"},
        
    ]
    return(
        <div className="bg-muted/40 dark:bg-muted/10 backdrop-blur-md shadow-lg  min-h-screen md:w-64   fixed border-r ">
            <div className="px-6 py-6">
                <h1 href="#" className="text-2xl dark:text-white text-indigo-700 font-bold mb-8  ">My Portfolio</h1>

                <ul className="flex flex-col text-gray-200 gap-4 ">
                   {
                    sideBarItems.map((item,index)=>(
                        <a  href={`#${item.link}` }key={index} className={`${item.className}`}>
                            {item.icon}
                            {item.label}
                            </a>
                      
                        
                    ))
                   }
                </ul>
            </div>

        </div>
    )
}
export default SideBar