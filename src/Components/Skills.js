import html from "../assets/icons/HTML.png";
import css from "../assets/icons/CSS.png";
import js from "../assets/icons/JS.png" ;
import react from "../assets/icons/REACT.png";
import tailwind from "../assets/icons/TAILWIND.png";
import git from '../assets/icons/GIT.png';
import github from '../assets/icons/GITHUB.png';
import db from "../assets/icons/db.png";
import node from "../assets/icons/node.png";
import figma from "../assets/icons/figma.png";
import postman from "../assets/icons/postman.png";
import express from "../assets/icons/express.png";
import vscode from "../assets/icons/vscode.png";
import { useState  } from "react";


const Skills = () =>{
    const [activeTab , setActiveTab] = useState('generalist');

    const baseStyle = "px-10 py-2 rounded-full transition-all duration-300";

    const activestyle = "bg-white text-black ";

    const inactivestyle = "bg-black border-2 border-white text-white";



    return(
        <>
            <div className="container min-h-screen ">
                <h1 className="font-monument text-white text-4xl pt-16 flex justify-center items-center">Skills</h1>
                
                <div className= "container flex justify-center items-center mt-5 gap-6">
                    <button onClick={()=>{
                        setActiveTab('generalist')
                    }}
                    className={`${baseStyle} ${
                        activeTab === "generalist" ? activestyle :inactivestyle
                    }`}
                    >Generalist</button>
                   
                    <button onClick={() =>{
                        setActiveTab('tools')
                    }}
                    className = {`${baseStyle} ${
                        activeTab === "tools" ? activestyle : inactivestyle
                    }`}
                    >Tools</button>
                </div>

                <div className=" flex  justify-center ">
                   {
                    activeTab === "generalist" &&(
                         <div className="    w-full md:w-1/2  backdrop-blur-sm bg-white/20 min-h-[200px] grid grid-cols-2  sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4  gap-6 place-items-center  mx-auto my-16 rounded-[10px] p-6" >
                        <div>
                            <img src={html} alt="html"  className="h-28 w-28"/>
                            <p  className="text-white font-montserrat">HTML</p>
                            <div className="h-2 w-28 bg-black/30 rounded-full overflow-hidden">
                                <div className="h-full rounded-full bg-gradient-to-r from-neon via-white to-white transition-all duration-1000 w-[100%]"></div>
                            </div>
                        </div>
                        <div>
                            <img src={css} alt="css"  className="h-28 w-28" />
                            <p  className="text-white font-montserrat">CSS</p>
                            <div className="h-2 w-28 bg-black/30 rounded-full overflow-hidden">
                                <div className="h-full rounded-full bg-gradient-to-r from-neon via-white to-white transition-all duration-1000 w-[90%]"></div>
                            </div>
                        </div>
                        <div>
                             <img src={js} alt="js"  className="h-28 w-28"/>
                            <p  className="text-white font-montserrat">JS</p>
                            <div className="h-2 w-28 bg-black/30 rounded-full overflow-hidden">
                                <div className="h-full rounded-full bg-gradient-to-r from-neon via-white to-white transition-all duration-1000 w-[70%]"></div>
                            </div>
                        </div>
                        
                        <div>
                            <img src={db} alt="db"  className="h-28 w-28"/>
                            <p  className="text-white font-montserrat">MONGODB</p>
                            <div className="h-2 w-28 bg-black/30 rounded-full overflow-hidden">
                                <div className="h-full rounded-full bg-gradient-to-r from-neon via-white to-white transition-all duration-1000 w-[70%]"></div>
                            </div>
                        </div>
                        
                        <div>
                            <img src={react} alt="react"  className="h-28 w-28"/>
                            <p  className="text-white font-montserrat">REACT</p>
                            <div className="h-2 w-28 bg-black/30 rounded-full overflow-hidden">
                                <div className="h-full rounded-full bg-gradient-to-r from-neon via-white to-white transition-all duration-1000 w-[60%]"></div>
                            </div>
                        </div>
                        
                        <div>
                            <img src={tailwind} alt="tailwind"  className="h-28 w-28"/>
                            <p  className="text-white font-montserrat">TAILWIND</p>
                            <div className="h-2 w-28 bg-black/30 rounded-full overflow-hidden">
                                <div className="h-full rounded-full bg-gradient-to-r from-neon via-white to-white transition-all duration-1000 w-[90%]"></div>
                            </div>
                        </div>
                        
                        <div>
                            <img src={node} alt="node"  className="h-28 w-28"/>
                            <p  className="text-white font-montserrat">NODE</p>
                            <div className="h-2 w-28 bg-black/30 rounded-full overflow-hidden">
                                <div className="h-full rounded-full bg-gradient-to-r from-neon via-white to-white transition-all duration-1000 w-[70%]"></div>
                            </div>
                        </div>
                        
                        <div>
                            <img src={express} alt="express"  className="h-28 w-28" />
                            <p  className="text-white font-montserrat">EXPRESS</p>
                            <div className="h-2 w-28 bg-black/30 rounded-full overflow-hidden">
                                <div className="h-full rounded-full bg-gradient-to-r from-neon via-white to-white transition-all duration-1000 w-[80%]"></div>
                            </div>
                        </div>
                    </div>

                    )
                   }

                   {activeTab === "tools" &&(
                     <div className=" w-full md:w-1/2 backdrop-blur-sm bg-white/20 min-h-[200px] grid grid-cols-2  sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4  gap-6 place-items-center  mx-auto my-16 rounded-[10px] p-6"id="frontend">
                        <div>
                            <img src={git} alt="git"  className="h-28 w-28"/>
                            <p  className="text-white font-montserrat">GIT</p>
                            <div className="h-2 w-28 bg-black/30 rounded-full overflow-hidden">
                                <div className="h-full rounded-full bg-gradient-to-r from-neon via-white to-white transition-all duration-1000 w-[80%]"></div>
                            </div>
                        </div>
                        <div>
                            <img src={github} alt="github"  className="h-28 w-28" />
                            <p  className="text-white font-montserrat">GITHUB</p>
                            <div className="h-2 w-28 bg-black/30 rounded-full overflow-hidden">
                                <div className="h-full rounded-full bg-gradient-to-r from-neon via-white to-white transition-all duration-1000 w-[100%]"></div>
                            </div>
                        </div>
                        <div>
                             <img src={figma} alt="figma"  className="h-28 w-28"/>
                            <p  className="text-white font-montserrat">FIGMA</p>
                            <div className="h-2 w-28 bg-black/30 rounded-full overflow-hidden">
                                <div className="h-full rounded-full bg-gradient-to-r from-neon via-white to-white transition-all duration-1000 w-[70%]"></div>
                            </div>
                        </div>
                        
                        <div>
                            <img src={postman} alt="postman"  className="h-28 w-[8.2rem]"/>
                            <p  className="text-white font-montserrat">POSTMAN</p>
                            <div className="h-2 w-28 bg-black/30 rounded-full overflow-hidden">
                                <div className="h-full rounded-full bg-gradient-to-r from-neon via-white to-white transition-all duration-1000 w-[70%]"></div>
                            </div>
                        </div>
                        
                        <div>
                            <img src={vscode} alt="vscode"  className="h-28 w-28"/>
                            <p  className="text-white font-montserrat">VSCODE</p>
                            <div className="h-2 w-28 bg-black/30 rounded-full overflow-hidden">
                                <div className="h-full rounded-full bg-gradient-to-r from-neon via-white to-white transition-all duration-1000 w-[96%]"></div>
                            </div>
                        </div>
                        
                        
                    </div>

                   )}
                </div>
            </div>
        </>
    );
};

export default Skills;