import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { FaGithub } from "react-icons/fa";

const Karya = () => {
  const karyaList = [
    {
      title: "Lorem Ipsum",
      author: "John Doe",
      desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mauris non lacus porttitor, pharetra mauris sit amet, dictum magna. Cras in diam id ipsum laoreet ultrices sed ac risus. In hac habitasse platea dictumst. Fusce eu tincidunt magna, e...",
      img: "https://cdn.prod.website-files.com/6100d0111a4ed76bc1b9fd54/6193dca3e8165c52e89c7f2b_florian-olivo-4hbJ-eymZ1o-unsplash.jpg",
      link: "#",
      github: "https://github.com/",
    },
    {
      title: "Lorem Ipsum",
      author: "Jane Smith",
      desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mauris non lacus porttitor, pharetra mauris sit amet, dictum magna. Cras in diam id ipsum laoreet ultrices sed ac risus. In hac habitasse platea dictumst. Fusce eu tincidunt magna, e...",
      img: "https://cdn.prod.website-files.com/6100d0111a4ed76bc1b9fd54/6193dca3e8165c52e89c7f2b_florian-olivo-4hbJ-eymZ1o-unsplash.jpg",
      link: "#",
      github: "https://github.com/",
    },
    {
      title: "Lorem Ipsum",
      author: "Michael Lee",
      desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mauris non lacus porttitor, pharetra mauris sit amet, dictum magna. Cras in diam id ipsum laoreet ultrices sed ac risus. In hac habitasse platea dictumst. Fusce eu tincidunt magna, e...",
      img: "https://cdn.prod.website-files.com/6100d0111a4ed76bc1b9fd54/6193dca3e8165c52e89c7f2b_florian-olivo-4hbJ-eymZ1o-unsplash.jpg",
      link: "#",
      github: "https://github.com/",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-100 via-white to-white">
      <Navbar />

      {/* Header */}
      <div className="text-center px-4 pt-12">
        <h1 className="text-3xl md:text-4xl font-urbanist font-bold">Karya</h1>
        <p className="mt-3 max-w-2xl mx-auto text-sm md:text-base opacity-80">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam
          vehicula, felis eget venenatis tincidunt, libero ipsum aliquam justo,
          in varius mauris est et ligula.
        </p>
      </div>

      {/* List Card */}
      <div className="max-w-6xl mx-auto px-6 py-12 space-y-10">
        {karyaList.map((item, idx) => (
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
              <h2 className="text-xl font-bold font-urbanist text-gray-900">
                {item.title}
              </h2>
              <p className="text-sm text-gray-500 mt-1">By {item.author}</p>
              <p className="text-gray-700 text-sm md:text-base mt-2">
                {item.desc}
              </p>

              {/* Tombol */}
              <div className="mt-4 flex items-center gap-3">
                <a
                  href={item.link}
                  className="self-start inline-block px-5 py-2 text-sm font-semibold text-white rounded-full 
                  bg-gradient-to-r from-[#2A9D8F] to-[#3AB795]
                  shadow-md hover:opacity-90 transition-all duration-300"
                >
                  Lihat Karya
                </a>
                <a
                  href={item.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-gray-800 border border-gray-300 rounded-full hover:bg-gray-100 transition-all duration-300"
                >
                  <FaGithub className="text-lg" />
                  GitHub
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      <Footer />
    </div>
  );
};

export default Karya;
