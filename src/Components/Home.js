import resume from '../assets/projects/Resume.pdf';
import { AiFillHome } from "react-icons/ai";
import { FaUserCircle, FaProjectDiagram } from "react-icons/fa";
import { MdBuild, MdMail } from "react-icons/md";

const Home = () =>{
      

 return(
    <>
      <div className="container min-w-full font-machina">
            <nav className="bg-white/5 backdrop-blur-md mt-5 p-3 flex flex-row justify-around gap-6 ">
                <a href={resume}  className="text-black bg-white px-4 py-2 w-40 hover:text-neon hover:bg-black  rounded-full border-2 border-white  font-bold cursor-pointer mr-72 ml-14 transition-all duration-300 tracking-wide">Resume</a>
                <div className="container text-white hidden md:flex md:flex-row md:justify-around mr-48 mt-2  mb-2 px-12">
                  <a href="#Home" className="hover:text-black hover:bg-white transition-colors duration-300  px-2">Home</a>
                  <a href="#Profile" className="hover:text-black  hover:bg-white px-2 transition-colors duration-300">Profile</a>
                  <a href ="#Skills" className="hover:text-black  hover:bg-white px-2 transition-colors duration-300">Skills</a>
                  <a href="#Project" className="hover:text-black  hover:bg-white px-2 transition-colors duration-300">Projects</a>
                  <a href="#Connect" className="hover:text-black  hover:bg-white px-2 transition-colors duration-300" >Connect</a>
                </div>
            </nav>
      </div>
      <div className="container flex flex-col justify-center items-center text-white min-h-[90vh]">
        <p className='font-monument text-center text-2xl text-neon pb-4'>Hi , I'm Lakshmi Priya J</p>
  <p className="font-monument text-center text-4xl">
    Designer by Heart, Coder by Choice
  </p>

  <p className="text-xl font-monument mt-2">
    want to hire me
  </p>

  <div className="flex gap-6 mt-6">
    <a href='#Connect' className="font-montserrat font-bold text-xl bg-white text-black px-8 py-4 rounded-full hover:border hover:border-white  transition">
      Connect
    </a>

    <a href="#Project"className="font-montserrat font-bold text-xl border border-white text-white px-8 py-4 rounded-full hover:bg-white hover:text-black transition">
      View Work
    </a>
  </div>
          <div className="md:hidden lg:hidden  z-50 fixed flex flex-col gap-4 justify-center items-center font-montserrat text-black px-3 py-1 rounded-2xl bg-white/40 backdrop-blur-sm  top-32 right-2 -translate-y-1/2 cursor-pointer ">
          <a href="#Home" className="flex items-center rounded-xl hover:bg-black  p-[1px] hover:text-neon">
            <AiFillHome className='text-3xl' /> 
          </a>
          <a href="#Profile" className="flex items-center rounded-xl  hover:bg-black  p-[1px] hover:text-neon">
            <FaUserCircle className='text-3xl' /> 
          </a>
          <a href="#Skills" className="flex items-center rounded-xl hover:bg-black  p-[1px] hover:text-neon">
            <MdBuild className='text-3xl'/> 
          </a>
          <a href="#Project" className="flex items-center rounded-xl hover:bg-black  p-[1px] hover:text-neon">
            <FaProjectDiagram className='text-3xl'/> 
          </a>
          <a href="#Connect" className="flex items-center rounded-xl  hover:bg-black  p-[1px] hover:text-neon">
            <MdMail className='text-3xl'/> 
          </a>
        </div>
</div>

    </>
 )
};

export default Home ; 