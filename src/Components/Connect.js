import emailjs from 'emailjs-com';
import { useState } from 'react';

const Connect = ()=>{

    const [formData , setFormData] = useState({
        name:"",
        email: "",
        message:"",
    });

    const handleChange =(e)=>{
        setFormData({
            ...formData,
            [e.target.name] : e.target.value,
    });
  }

    const sendEmail = (e) =>{
        e.preventDefault();

                emailjs.send(
            "service_vc01jdi",
            "template_k9v1p2s",
            {
                name: formData.name.trim(),
                email: formData.email.trim(),
                message: formData.message.trim(),
            },
            "DY5mvzSQayoIAm-Ck"
            )

            .then(
                ()=>{
                    alert("Message sent Successfull");
                    setFormData({name:"" , email:"", message:"" })
                })
            .catch((error) =>{
                console.error(error);
                alert("Failed to send messages");
            });
    }
    return(
        <>
            <div className="container min-h-screen">
            <div className='flex justify-center items-center flex-col'>
                  <h1 className="text-white font-monument mt-16 text-3xl pt-8 ">Connect With Me</h1>
                 <p className="font-montserrat text-xl text-white max-w-2xl mx-2">
                  <span className="block font-semibold mb-8 text-center pt-8 text-neon ">Let’s Connect!</span>

                  Got an idea, a project, or just want to say hi?
                  I’d love to hear from you! Whether it’s collaboration, feedback, or opportunities, my inbox is always open.
                  <br /><br />
                  Drop me a message and let’s build something amazing together 🚀
                </p>
            </div>

               <div className="min-h-screen flex items-center justify-center">
  <form onSubmit={sendEmail} className="w-full max-w-md bg-white/20 backdrop-blur-md p-8 rounded-xl space-y-6">

    {/* NAME */}
    <div className="relative">
      <input
        type="text"
        id="name"
        name='name'
        placeholder=" "
        className="peer w-full px-3 pt-5 pb-2 text-white bg-transparent border border-white/40 rounded-md outline-none focus:border-white transition font-machina"
        required
        value={formData.name}
        onChange={handleChange}
      />
      <label
        htmlFor="name"
       className={`absolute left-3 top-3 text-neon text-sm pointer-events-none transition-all peer-focus:top-1 peer-focus:text-xs peer-focus:text-white peer-focus:bg-black px-1 
      ${
      formData.name.length > 0
        ? "top-1 text-xs text-white bg-black"
        : "top-4 text-base"
    }`}
      >
        Your Name
      </label>
    </div>

    {/* EMAIL */}
    <div className="relative">
      <input
        type="email"
        id="email"
        name='email'
        placeholder=" "
        className="peer w-full px-3 pt-5 pb-2 text-white bg-transparent border border-white/40 rounded-md outline-none focus:border-white transition font-machina"
        required
        value={formData.email}
        onChange={handleChange}
      />
      <label
        htmlFor="email"
        className={`absolute left-3 top-3 text-neon text-sm pointer-events-none transition-all peer-focus:top-1 peer-focus:text-xs peer-focus:text-white peer-focus:bg-black px-1 
      ${
      formData.name.length > 0
        ? "top-1 text-xs text-white bg-black"
        : "top-4 text-base"
    }`}
      >
        Email Address
      </label>
    </div>

    {/* MESSAGE */}
    <div className="relative">
      <textarea
        id="message"
        rows="4"
        placeholder=" "
        name='message'
        className="peer w-full px-3 pt-5 pb-2 text-white bg-transparent border border-white/40 rounded-md outline-none focus:border-white transition resize-none font-machina"
        required
        value={formData.message}
        onChange={handleChange}
      ></textarea>
      <label
        htmlFor="message"
        className={`absolute left-3 top-3 text-neon text-sm pointer-events-none transition-all peer-focus:top-1 peer-focus:text-xs peer-focus:text-white peer-focus:bg-black px-1 
      ${
      formData.message.length > 0
        ? "top-1 text-xs text-white bg-black"
        : "top-4 text-base"
    }`}
      >
        Your Message
      </label>
    </div>
    
    {/* SUBMIT BUTTON */}
    <button
      type="submit"
      className="w-full py-3 rounded-full bg-white text-black font-montserrat font-bold text-lg
        hover:bg-black hover:text-white hover:border hover:border-white transition-all duration-300"
    >
      Send Message   </button>

  </form>
</div>

             </div>
        </>
    );
};

export default Connect;