import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

const Milestone = () => {
  const milestones = [
    {
      year: "2019",
      text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam vehicula felis eget venenatis tincidunt.",
      image:
        "https://www.smkn4-tsm.sch.id/images/sarpras/prasarana/small/11/tp1.jpg",
    },
    {
      year: "2020",
      text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam vehicula felis eget venenatis tincidunt.",
      image:
        "https://www.smkn4-tsm.sch.id/images/sarpras/prasarana/small/11/tp1.jpg",
    },
    {
      year: "2021",
      text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam vehicula felis eget venenatis tincidunt.",
      image:
        "https://www.smkn4-tsm.sch.id/images/sarpras/prasarana/small/11/tp1.jpg",
    },
    {
      year: "2022",
      text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam vehicula felis eget venenatis tincidunt.",
      image:
        "https://www.smkn4-tsm.sch.id/images/sarpras/prasarana/small/11/tp1.jpg",
    },
    {
      year: "2023",
      text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam vehicula felis eget venenatis tincidunt.",
      image:
        "https://www.smkn4-tsm.sch.id/images/sarpras/prasarana/small/11/tp1.jpg",
    },
    {
      year: "2024",
      text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam vehicula felis eget venenatis tincidunt.",
      image:
        "https://www.smkn4-tsm.sch.id/images/sarpras/prasarana/small/11/tp1.jpg",
    },
    {
      year: "2025",
      text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam vehicula felis eget venenatis tincidunt.",
      image:
        "https://www.smkn4-tsm.sch.id/images/sarpras/prasarana/small/11/tp1.jpg",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-tr from-[#2A9D8F] to-[#25C499] font-poppins text-white relative">
      {/* Navbar */}
      <Navbar />

      {/* Header */}
      <div className="text-center px-4 pt-12">
        <h1 className="text-3xl md:text-4xl font-bold">Milestone</h1>
        <p className="mt-3 max-w-2xl mx-auto text-sm md:text-base opacity-80">
          Kilas balik perjalanan PPLG — tonggak penting dan momen yang bikin
          kita berkembang. Lihat progres dari tahun ke tahun.
        </p>
      </div>

      {/* Timeline */}
      <div className="relative max-w-5xl mx-auto mt-16 px-4 mb-10">
        {/* Vertical line */}
        <div className="absolute left-1/2 top-0 h-full w-[2px] bg-white/30 transform -translate-x-1/2 mt-5"></div>

        <div className="space-y-16">
          {milestones.map((item, index) => (
            <div
              key={index}
              className={`flex items-center ${
                index % 2 === 0 ? "justify-start" : "justify-end"
              }`}
            >
              {/* Card */}
              <div className=" bg-white/25 border border-white/40 backdrop-blur-lg backdrop-saturate-150 drop-shadow-md rounded-xl shadow-lg w-[80%] md:w-5/12  transition duration-300 transform scale-90 md:scale-100 overflow-hidden">
                {/* Image Full */}
                <img
                  src={item.image}
                  alt={`Milestone ${item.year}`}
                  className="w-full h-32 md:h-40 object-cover"
                />

                {/* Content */}
                <div className="p-4 md:p-6 text-center">
                  <h3 className="text-base md:text-lg font-bold mb-2">
                    {item.year}
                  </h3>
                  <p className="text-xs md:text-sm opacity-80">{item.text}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Milestone;
