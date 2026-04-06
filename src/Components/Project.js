import PC from "../assets/projects/Pc.png";
import { ArrowUpRight } from "lucide-react";
import kalai from '../assets/projects/Kalai.png';
import westauro from '../assets/projects/westauro.png';
import fin from "../assets/projects/mobile.png";

const Project = () =>{
    return(
    <>
        <div className="container min-h-screen  ">
            <h1 className="font-monument flex justify-center items-center text-4xl text-white mx-auto mt-24 pt-4">Projects</h1>
            {/*Grid*/}
            <div className=" grid grid-cols-1 md:grid-cols-2 gap-4 mt-16 px-16 ">
                    {/*Card*/}
                    <div className=" relative group bg-white/20 backdrop-blur-md rounded-xl overflow-hidden p-4 ">
                      <img src={PC} alt="PC heaven" className="w-full h-[220px] object-cover" />
                      {/*Hover icon*/}
                      <a href="https://eloquent-malabi-70ed0d.netlify.app/"  className=" absolute top-4 right-4 p-3 rounded-full z-10 bg-white/20  backdrop-blur-md text-white opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300 ">
                        <ArrowUpRight className="w-5 h-5" />
                      </a>
                      <div className="absolute top-0 right-0 h-full w-full bg-black/20 opacity-0 group-hover:opacity-100 rounded z-1 "></div>

                     <div>
                        <h3 className="text-white font-machina font-[300] text-2xl p-2" >E-Commerce Website </h3>
                      <p className="text-white font-montserrat pl-2 md:block hidden">Clean and minimal website designed and developed using HTML and CSS </p>
                     </div>
                    </div>

                     {/*Card*/}
                    <div className=" relative group bg-white/20 rounded-xl backdrop-blur-md overflow-hidden p-4">
                      <img src={kalai} alt="kalai" className="w-full h-[220px] object-cover" />
                      {/*Hover icon*/}
                      <a href="https://kallurikalaithiruvizha2025.netlify.app/"  className=" absolute top-4 right-4 p-3 rounded-full z-10 bg-white/20  backdrop-blur-md text-white opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300 ">
                        <ArrowUpRight className="w-5 h-5" />
                      </a>
                      <div className="absolute top-0 right-0 h-full w-full bg-black/20  opacity-0 group-hover:opacity-100 rounded z-1 "></div>

                     <div>
                        <h3 className="text-white font-machina font-[300] text-2xl p-2" >College Fest Website</h3>
                      <p className="text-white font-montserrat md:block hidden pl-2">A college festival website built by a collaborative team, with my active involvement in design and development.</p>
                     </div>
                    </div>

                     {/*Card*/}
                    <div className=" relative group bg-white/20 backdrop-blur-md rounded-xl overflow-hidden p-4">
                      <img src={westauro} alt="westauro" className="w-full h-[220px] object-cover" />
                      {/*Hover icon*/}
                      <a href="https://www.figma.com/design/axjaLQHyeKddRcyKldMrrM/West-Auro?node-id=0-1&t=ldKJmyOX55jtPP2K-1"  className=" absolute top-4 right-4 p-3 rounded-full z-10 bg-white/20  backdrop-blur-md text-white opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300 ">
                        <ArrowUpRight className="w-5 h-5" />
                      </a>
                      <div className="absolute top-0 right-0 h-full w-full bg-black/20 opacity-0 group-hover:opacity-100 rounded z-1 "></div>

                     <div>
                        <h3 className="text-white font-machina font-[300] text-2xl p-2" >E-Commerce Design</h3>
                      <p className="text-white font-montserrat pl-2 md:block hidden">An e-commerce design focused on effortless shopping and smooth user flow.
Simple, clean, and user-centered.</p>
                     </div>
                    </div>
                    <div className=" relative group bg-white/20 backdrop-blur-md rounded-xl overflow-hidden p-4">
                      <img src={fin} alt="FinTech" className="w-full h-[220px] object-cover" />
                      {/*Hover icon*/}
                      <a href="https://www.figma.com/design/paoKztg2PXMZkye8OMaWlV/FinTech?node-id=0-1&t=AV95C3ishLp10lln-0"  className=" absolute top-4 right-4 p-3 rounded-full z-10 bg-white/20  backdrop-blur-md text-white opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300 ">
                        <ArrowUpRight className="w-5 h-5" />
                      </a>
                      <div className="absolute top-0 right-0 h-full w-full bg-black/20 opacity-0 group-hover:opacity-100 rounded z-1 "></div>

                     <div>
                        <h3 className="text-white font-machina font-[300] text-2xl p-2" >Personal Finance & Goal Tracking App</h3>
                      <p className="text-white font-montserrat pl-2 md:block hidden">A user-centric FinTech application designed to track expenses, manage savings, and achieve financial goals.
Focused on intuitive UI/UX to simplify everyday money management.</p>
                     </div>
                    </div>
                    
                    
            </div>
        </div>
       

    </>
    );
}

export default Project;