const timelineData = [
  {
    title: "Bachelor of Information Technology",
    place: "UCE, Tindivanam",
    score: "Avg GPA : 8.61 till now",
    side: "left",
  },
  {
    title: "Higher Secondary",
    place: "Vivekananda Vidhyalaya Mat.Hr.Sec School",
    score: "Percentage : 95%",
    side: "right",
  },
 
];

const Profile = () => {
  return (
    <div className="flex justify-center items-center min-h-screen">
      {/* Glass Container */}
      <div className="container bg-white backdrop-blur-sm min-h-screen w-full rounded relative px-10">

        {/* Heading */}
        <h1 className="text-4xl text-black font-monument text-center pt-16">
          Profile
        </h1>

        {/* Timeline Section */}
        <section className="relative py-20">

          {/* Center Vertical Line */}
          <div className="absolute left-1/2 top-0 h-full w-[2px] bg-black/20 -translate-x-1/2"></div>

          <div className="space-y-20">
            {timelineData.map((item, index) => (
              <div
                key={index}
                className={`relative flex w-full items-center ${
                  item.side === "left" ? "justify-start" : "justify-end"
                }`}
              >
                {/* Content Box */}
                <div
                  className={`w-[40vw] flex flex-col mr-5 ${
                    item.side === "left"
                      ? "text-right pr-12"
                      : "text-left pl-12"
                  }`}
                >
                  <h3 className="font-machina md:text-2xl text-xl text-black">
                    {item.title}
                  </h3>
                  <p className="text-sm opacity-70 mt-1 text-black">
                    {item.place}
                  </p>
                  <p className="mt-2 text-[12px]  md:text-sm font-bold text-black">
                    {item.score}
                  </p>
                </div>

                {/* Glowing Node */}
                <div className="absolute left-1/2 -translate-x-1/2">
                  <div className="relative w-5 h-5 rounded-full bg-neon">
                    <div className="absolute inset-0 rounded-full bg-neon blur-lg opacity-70"></div>
                  </div>
                </div>

              </div>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
};

export default Profile;
