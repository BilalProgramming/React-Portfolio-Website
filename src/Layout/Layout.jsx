import Navbar from "../Components/Navbar"
import SideBar from "../Components/Sidebar"

const Layout=({children})=>{
    return(
        <div>
        {/* <SideBar /> */}
        <Navbar />
        <main className="">{children}</main>
        </div>
        
    )
}
export default Layout