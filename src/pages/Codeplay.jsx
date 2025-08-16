import Footer from "../components/Footer";
import GreenCard from "../components/GreenCard";
import Navbar from "../components/Navbar";
const dataOrganisasi = [
  {
    nama: "John Doe",
    jabatan: "Lorem Ipsum",
    foto: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSyW1LFVLrTeSynKd6fZW2JFbbIwM3-jBJilg&s",
  },
  {
    nama: "John Doe",
    jabatan: "Lorem Ipsum",
    foto: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSyW1LFVLrTeSynKd6fZW2JFbbIwM3-jBJilg&s",
  },
  {
    nama: "John Doe",
    jabatan: "Lorem Ipsum",
    foto: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSyW1LFVLrTeSynKd6fZW2JFbbIwM3-jBJilg&s",
  },
  {
    nama: "John Doe",
    jabatan: "Lorem Ipsum",
    foto: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSyW1LFVLrTeSynKd6fZW2JFbbIwM3-jBJilg&s",
  },
  {
    nama: "John Doe",
    jabatan: "Lorem Ipsum",
    foto: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSyW1LFVLrTeSynKd6fZW2JFbbIwM3-jBJilg&s",
  },
];

const Codeplay = () => {
  return (
    <div className="min-h-screen bg-gradient-to-tr from-[#2A9D8F] to-[#25C499] font-poppins">
      {/* Navbar */}
      <Navbar />

      {/* Header */}
      <div className="text-center text-white p-8 mt-12 max-w-[300px] mx-auto bg-white/20 backdrop-blur-lg rounded-xl shadow-lg  border border-white/30 ">
        <h1 className="text-3xl md:text-4xl font-bold">Codeplay</h1>
      </div>
      {/* About */}
      <div className="max-w-6xl mx-auto px-6 py-20 text-white">
        <h1 className="text-2xl font-bold font-urbanist text-center mb-12">
          Tentang
        </h1>
        <div className="grid md:grid-cols-2 gap-10 items-center">
          {/* Deskripsi */}
          <p className="text-lg leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam
            vehicula, felis eget venenatis tincidunt, libero ipsum aliquam
            justo, in varius mauris est et ligula. Integer vel diam sed sapien
            fermentum suscipit.
          </p>
          {/* Card Gambar */}
          <div className="bg-white/20 backdrop-blur-lg rounded-xl shadow-lg h-48 border border-white/30"></div>
        </div>
      </div>
         {/* Anggota */}
        <div className="mt-20">
          <h2 className="text-2xl font-bold font-urbanist text-center text-white mb-12">
            Anggota
          </h2>
          {/* Grid Card Custom */}
          <div className="max-w-6xl mx-auto px-4 py-12 grid gap-8">
            {/* Satu card di atas */}
            <div className="flex justify-center">
              <GreenCard data={dataOrganisasi[0]} />
            </div>

            {/* Satu card di tengah */}
            <div className="flex justify-center">
              <GreenCard data={dataOrganisasi[1]} />
            </div>

            {/* Grid bawah */}
            <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3 justify-items-center">
              {dataOrganisasi.slice(2).map((data, index) => (
                <GreenCard key={index} data={data} />
              ))}
            </div>
          </div>
        </div>
        {/* Kegiatan */}
        <div className="mt-20">
          <h2 className="text-2xl font-bold font-urbanist text-white text-center mb-12">
            Kegiatan
          </h2>
          {/* Grid Costum Card Kegiatan */}
          <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3 p-8  ">
            {[
              "https://via.placeholder.com/400x200",
              "https://via.placeholder.com/400x200",
              "https://via.placeholder.com/400x200",
              "https://via.placeholder.com/400x200",
              "https://via.placeholder.com/400x200",
              "https://via.placeholder.com/400x200",
            ].map((src, i) => (
              <div
                key={i}
                className="bg-white/20 backdrop-blur-lg rounded-xl shadow-lg h-48 border border-white/30 overflow-hidden"
              >
                <img
                  src={src}
                  alt={`Kegiatan ${i + 1}`}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <Footer />
    </div>
  );
};

export default Codeplay;
