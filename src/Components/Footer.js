import { FaGithub, FaLinkedin ,FaEnvelope } from "react-icons/fa";


const Footer = () =>{
    return(
        <>
            <div className="bg-neon w-full flex justify-around p-12 ">
                <div >
                   
                    <div className="flex flex-col gap-12 mt-4  text-black">
                        <div className="flex justify-center items-center">
                            <h2 className="font-machina text-black font-bold text-3xl">Lakshmi Priya J</h2>
                        </div>
                        <div className="flex flex-row gap-4 lg:gap-14 md:gap-12 mt-2 font-montserrat">
                            <a href="#Home" className=" relative inline-block after:content-[''] after:h-[2px] after:w-0 hover:after:w-16 after:bg-black after:transition-all after:duration-300 after:absolute after:left-0 after:-bottom-1">Home</a>
                        <a href="#Profile" className=" relative inline-block after:content-[''] after:h-[2px] after:w-0 hover:after:w-16 after:bg-black after:transition-all after:duration-300 after:absolute after:left-0 after:-bottom-1">Profile</a>
                        <a href="#Skills" className=" relative inline-block after:content-[''] after:h-[2px] after:w-0 hover:after:w-16 after:bg-black after:transition-all after:duration-300 after:absolute after:left-0 after:-bottom-1">Skills</a>
                        <a href="#Projects" className=" relative inline-block after:content-[''] after:h-[2px] after:w-0 hover:after:w-16 after:bg-black after:transition-all after:duration-300 after:absolute after:left-0 after:-bottom-1">Projects</a>
                        <a href="#Connect"className=" relative inline-block after:content-[''] after:h-[2px] after:w-0 hover:after:w-16 after:bg-black after:transition-all after:duration-300 after:absolute after:left-0 after:-bottom-1">Connect</a>
                        </div>
                            <div className="flex justify-center items-center gap-6">
                                    <a
                                        href="https://github.com/Lakhs07"
                                        target="_blank"
                                        rel="noreferrer"
                                        className="text-neon p-4 bg-black rounded-2xl text-2xl hover:text-white transition-all duration-300"
                                    >
                                        <FaGithub />
                                    </a>

                                    <a
                                        href="https://www.linkedin.com/in/lakshmipriyaj07"
                                        target="_blank"
                                        rel="noreferrer"
                                        className="text-neon p-4 bg-black rounded-2xl text-2xl hover:text-white transition-all duration-300"
                                    >
                                        <FaLinkedin />
                                    </a>
                                   <a
                                        href="mailto:lakshmipriyaj2005@gmail.com"
                                        className="text-neon p-4 bg-black rounded-2xl text-2xl hover:text-white transition-all duration-300"
                                        aria-label="Email"
                                        >
                                        <FaEnvelope />
                                        </a>

                                    
                            </div>
                    <p className="flex justify-center items-center font-montserrat">&copy; 2025. All rights reserved </p>
                    </div>
                </div>

            </div>
        </>
    );   
}

export default Footer;