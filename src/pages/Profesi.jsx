import Navbar from "../components/Navbar";
const profesiList = [
  {
    titleJob: "Lorem Ipsum",
    desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mauris non lacus porttitor, pharetra mauris sit amet, dictum magna. Cras in diam id ipsum laoreet ultrices sed ac risus. In hac habitasse platea dictumst. Fusce eu tincidunt magna, e...",
    img: "https://cdn.prod.website-files.com/6100d0111a4ed76bc1b9fd54/6193dca3e8165c52e89c7f2b_florian-olivo-4hbJ-eymZ1o-unsplash.jpg",
  },
  {
    title: "Lorem Ipsum",
    titleJob: "Lorem Ipsum",
    desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mauris non lacus porttitor, pharetra mauris sit amet, dictum magna. Cras in diam id ipsum laoreet ultrices sed ac risus. In hac habitasse platea dictumst. Fusce eu tincidunt magna, e...",
    img: "https://cdn.prod.website-files.com/6100d0111a4ed76bc1b9fd54/6193dca3e8165c52e89c7f2b_florian-olivo-4hbJ-eymZ1o-unsplash.jpg",
  },
  {
    titleJob: "Lorem Ipsum",
    desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mauris non lacus porttitor, pharetra mauris sit amet, dictum magna. Cras in diam id ipsum laoreet ultrices sed ac risus. In hac habitasse platea dictumst. Fusce eu tincidunt magna, e...",
    img: "https://cdn.prod.website-files.com/6100d0111a4ed76bc1b9fd54/6193dca3e8165c52e89c7f2b_florian-olivo-4hbJ-eymZ1o-unsplash.jpg",
  },
];
const Profesi = () => {
  return (
    <div className="min-h-screen  bg-gradient-to-tr from-[#2A9D8F] to-[#25C499] font-poppins">
      {/* Navbar */}
      <Navbar />
      {/* Header */}
      <div className="text-center text-white px-4 pt-12">
        <h1 className="text-3xl md:text-4xl font-bold">Profesi</h1>
        <p className="mt-3 max-w-2xl mx-auto text-sm md:text-base opacity-80">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam
          vehicula felis eget venenatis tincidunt.
        </p>
      </div>
      {/* Profesi Card */}
      {/* List Card */}
            <div className="max-w-6xl mx-auto px-6 py-12 space-y-10">
              {profesiList.map((item, idx) => (
                <div
                  key={idx}
                  className="flex flex-col md:flex-row items-center md:items-start rounded-lg overflow-hidden"
                >
                  {/* Gambar */}
                  <div className="w-full md:w-1/3">
                    <img
                      src={item.img}
                      alt={item.title}
                      className="w-full h-48 md:h-full object-cover"
                    />
                  </div>
      
                  {/* Konten */}
                  <div className="w-full md:w-2/3 p-6 flex flex-col justify-center">
                    <h2 className="text-xl font-bold font-urbanist text-white">
                      {item.titleJob}
                    </h2>
                    <p className=" text-sm md:text-base mt-2 text-white">
                      {item.desc}
                    </p>
      
                  </div>
                </div>
              ))}
            </div>
    </div>
  );
};

export default Profesi;
