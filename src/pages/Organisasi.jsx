import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";

const Organisasi = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-100 via-white to-white font-poppins">
      {/* Navbar */}
      <Navbar />

      {/* Bagian Organisasi */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-3xl sm:text-4xl font-bold font-urbanist text-center mb-12">
          Organisasi
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Deskripsi */}
          <p className="text-sm sm:text-lg leading-relaxed text-gray-700 ">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam
            vehicula, felis eget venenatis tincidunt, libero ipsum aliquam
            justo, in varius mauris est et ligula. Integer vel diam sed sapien
            fermentum suscipit.
          </p>

          {/* Card Gambar */}
          <div className="flex justify-center">
            <div className="relative w-full max-w-[250px] sm:max-w-[300px] md:max-w-[350px] lg:max-w-[400px] aspect-square">
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#2AA197] to-[#ADEBDD] shadow-2xl blur-[80px] opacity-80 z-0"></div>
              <div className="relative w-full h-full rounded-full bg-gradient-to-b from-[#2AA197] to-[#ADEBDD] z-10"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Section Jenis Organisasi */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 space-y-10">
        {/* Card Himpunan */}
        <div className="bg-gradient-to-br from-[#2A9D8F] to-[#ADEBDD] rounded-xl shadow-lg p-6 text-white">
          <h2 className="text-2xl font-bold font-urbanist mb-3">Himpunan</h2>
          <p className="mb-4">
            Himpunan adalah organisasi mahasiswa yang mewadahi aspirasi, minat,
            dan bakat di lingkungan kampus. Berfungsi sebagai sarana komunikasi
            dan pengembangan diri anggota.
          </p>
          <Link to="/organisasi/himpunan"
            className="px-4 py-2 rounded-2xl font-semibold transition 
      bg-white/20 backdrop-blur-md border border-white/30 shadow-lg hover:bg-white/30"
          >
            Selengkapnya
          </Link>
        </div>

        {/* Card Codebar & Codeplay */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          <div className="bg-gradient-to-br from-[#2A9D8F] to-[#ADEBDD] rounded-xl shadow-lg p-6 text-white">
            <h2 className="text-xl font-bold font-urbanist mb-3">Codebar</h2>
            <p className="mb-4">
              Codebar adalah komunitas coding yang berfokus pada pengembangan
              keterampilan pemrograman untuk mahasiswa dari berbagai jurusan.
            </p>
            <Link to="/organisasi/codebar"
              className="px-4 py-2 rounded-2xl font-semibold transition 
      bg-white/20 backdrop-blur-md border border-white/30 shadow-lg hover:bg-white/30"
            >
              Selengkapnya
            </Link>
          </div>

          <div className="bg-gradient-to-br from-[#2A9D8F] to-[#ADEBDD] rounded-xl shadow-lg p-6 text-white">
            <h2 className="text-xl font-bold font-urbanist mb-3">Codeplay</h2>
            <p className="mb-4">
              Codeplay adalah wadah kreatif untuk mahasiswa yang ingin
              menggabungkan pemrograman dengan game development dan animasi.
            </p>
            <Link to="/organisasi/codeplay"
              className="px-4 py-2 rounded-2xl font-semibold transition 
      bg-white/20 backdrop-blur-md border border-white/30 shadow-lg hover:bg-white/30"
            >
              Selengkapnya
            </Link>
          </div>
        </div>
      </div>
      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Organisasi;
