import { div } from "framer-motion/client";
import Navbar from "../components/Navbar";
import GlassCard from "../components/GlassCard";
import Footer from "../components/Footer";
const data = [
  { label: "Total Prestasi", value: 30 },
  { label: "Total Prestasi", value: 30 },
  { label: "Total Prestasi", value: 30 },
];

const dataJuara = [
  {
    nama: "John Doe",
    juara: "1 St Place",
    foto: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSyW1LFVLrTeSynKd6fZW2JFbbIwM3-jBJilg&s",
  },
  {
    nama: "John Doe",
    juara: "1 St Place",
    foto: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSyW1LFVLrTeSynKd6fZW2JFbbIwM3-jBJilg&s",
  },
  {
    nama: "John Doe",
    juara: "1 St Place",
    foto: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSyW1LFVLrTeSynKd6fZW2JFbbIwM3-jBJilg&s",
  },
];
const PrestasiSiswa = () => {
  return (
    <div className="min-h-screen bg-gradient-to-tr from-[#2A9D8F] to-[#25C499] font-poppins">
      {/* Navbar */}
      <Navbar />

      {/* Header */}
      <div className="text-center text-white px-4 pt-12">
        <h1 className="text-3xl md:text-4xl font-bold">Prestasi Siswa</h1>
        <p className="mt-3 max-w-2xl mx-auto text-sm md:text-base opacity-80">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam
          dictum, urna at cursus dictum, enim erat cursus erat, nec dictum urna
          enim at enim.{" "}
        </p>
      </div>

      {/* Card Section */}
      <div className="max-w-7xl mx-auto px-6 sm:px-10 mt-[100px] mb-10">
        <div className="flex flex-row justify-between sm:grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {data.map((data, i) => (
            <div
              key={i}
              className="w-[30%] sm:w-auto rounded-xl bg-white/25 border border-white/40 backdrop-blur-lg backdrop-saturate-150 drop-shadow-md py-4 sm:py-14 px-3 sm:px-8 text-white text-center relative overflow-hidden group hover:scale-105 transition-all duration-300"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-white/5 rounded-xl pointer-events-none"></div>
              <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/60 to-transparent"></div>
              <div className="absolute inset-0 rounded-xl shadow-inner pointer-events-none"></div>
              <div className="relative z-10">
                <h2 className="text-base text-white sm:text-5xl font-bold font-poppins">
                  {data.value}
                </h2>
                <p className="text-[10px] text-white sm:text-xl font-poppins mt-1 sm:mt-2 opacity-90">
                  {data.label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Prestasi Per Tahun */}
      <div className="w-[40%] sm:w-auto text-center text-white px-8 py-4 mt-20 max-w-[300px] mx-auto rounded-xl bg-white/25 border border-white/40 backdrop-blur-lg backdrop-saturate-150 drop-shadow-md relative">
        <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-white/5 rounded-xl pointer-events-none"></div>
        <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/60 to-transparent"></div>
        <div className="absolute inset-0 rounded-xl shadow-inner pointer-events-none"></div>
        <h1 className="text-3xl md:text-4xl font-bold relative z-10">2025</h1>
      </div>
      {/* Card */}
      <div className="max-w-6xl mx-auto px-4 py-12 grid gap-8">
        {" "}
        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3 justify-items-center mt-10">
          {dataJuara.map((data, index) => (
            <GlassCard key={index} data={data} />
          ))}
        </div>
      </div>
       <div className="w-[40%] sm:w-auto text-center text-white px-8 py-4 mt-20 max-w-[300px] mx-auto rounded-xl bg-white/25 border border-white/40 backdrop-blur-lg backdrop-saturate-150 drop-shadow-md relative">
        <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-white/5 rounded-xl pointer-events-none"></div>
        <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/60 to-transparent"></div>
        <div className="absolute inset-0 rounded-xl shadow-inner pointer-events-none"></div>
        <h1 className="text-3xl md:text-4xl font-bold relative z-10">2024</h1>
      </div>
      {/* Card */}
      <div className="max-w-6xl mx-auto px-4 py-12 grid gap-8">
        {" "}
        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3 justify-items-center mt-10">
          {dataJuara.map((data, index) => (
            <GlassCard key={index} data={data} />
          ))}
        </div>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default PrestasiSiswa;
