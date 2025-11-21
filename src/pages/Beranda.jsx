import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const stats = [
  { label: "Siswa", value: 420 },
  { label: "Alumni", value: 32 },
  { label: "Guru", value: 40 },
];

const Beranda = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-100 via-white to-white">
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 sm:px-10 flex flex-col lg:flex-row items-center justify-between mt-20">
        {/* Teks */}
        <div className="text-center lg:text-left">
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold font-urbanist text-black">
            PPLG
          </h1>
          <p className="text-lg sm:text-lg md:text-xl font-poppins font-medium text-gray-600 mt-4">
            Belajar ngoding & bikin game seru bareng <br className="sm:block" />{" "}
            PPLG SMKN 4 Tasikmalaya
          </p>
        </div>

        {/* Gambar */}
        <div className="relative mt-10 lg:mt-0">
          <div className="relative w-[250px] sm:w-[300px] md:w-[350px] lg:w-[400px] h-[250px] sm:h-[300px] md:h-[350px] lg:h-[400px]">
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#2AA197] to-[#ADEBDD] shadow-2xl blur-[80px] opacity-80 z-0"></div>
            <div className="relative w-full h-full rounded-full bg-gradient-to-b from-[#2AA197] to-[#ADEBDD] z-10"></div>
          </div>
        </div>
      </div>

      {/* Card Section */}
      <div className="max-w-7xl mx-auto px-6 sm:px-10 mt-[100px] mb-10">
        <div className="flex flex-row justify-between sm:grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {stats.map((stat, i) => (
            <div
              key={i}
              className="w-[30%] sm:w-auto rounded-xl bg-gradient-to-br from-[#2AA197] to-[#ADEBDD] py-4 sm:py-14 border px-3 sm:px-8 shadow-xl text-white "
            >
              <h2 className="text-base sm:text-5xl font-bold font-poppins">
                {stat.value}
              </h2>
              <p className="text-[10px] sm:text-xl font-poppins mt-1 sm:mt-2">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Tambahan Section Apa Itu PPLG dan Alumni */}
      <div
        className="relative bg-gradient-to-tr from-[#2A9D8F] to-[#25C499] text-white mt-20 py-24 sm:py-32 z-10"
        style={{ clipPath: "polygon(0 5%, 100% 0%, 100% 95%, 0% 100%)" }}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-8 flex flex-col lg:flex-row items-center justify-between gap-10">
          {/* Teks Apa Itu PPLG */}
          <div className="lg:w-1/2 mt-56 lg:mt-56">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold font-urbanist mb-6">
              Apa Itu PPLG ?
            </h2>
            <p className="font-urbanist text-sm sm:text-base leading-relaxed mb-6">
              PPLG itu singkatan dari Pengembangan Perangkat Lunak dan Gim.
              Bahasa kerennya: Software & Game Development. Sejak 2014, PPLG
              (dulu namanya RPL) udah jadi rumahnya anak-anak kreatif di SMKN 4
              Tasikmalaya yang suka ngoding, desain, sama bikin game.
            </p>
          </div>

          {/* Gambar Siswa */}
          <div className="relative">
            <div className="w-[200px] sm:w-[250px] h-[200px] sm:h-[250px] rounded-full bg-white/20 flex items-center justify-center overflow-hidden">
              <img
                src="/path-to-your-image.png"
                alt="siswa"
                className="object-cover h-[95%]"
              />
            </div>
          </div>
        </div>

        {/* Section Alumni */}
        <div className="max-w-7xl mx-auto px-6 sm:px-8 mt-24 mb-56 sm:mb-56">
          <h2 className="text-center text-2xl sm:text-3xl md:text-4xl font-bold font-urbanist mb-4">
            Apa Kata Alumni?
          </h2>
          <p className="text-center max-w-2xl mx-auto mb-10 font-poppins text-base sm:text-lg">
            Alumni kita punya banyak cerita, dari ngoding sampe dunia kerja. Yuk
            intip kesannya!
          </p>
          <div className="flex gap-8 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-teal-500 mb-10">
            {[1, 2, 3, 4, 5, 6, 7].map((i) => (
              <div
                key={i}
                className="shrink-0 w-[250px] sm:w-auto min-w-[250px] sm:min-w-0 rounded-2xl bg-white/25 border border-white/40 backdrop-blur-lg backdrop-saturate-150 drop-shadow-md  py-8 sm:py-12 px-4 sm:px-4  text-white shadow-xl relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-white/5 rounded-xl pointer-events-none"></div>
                <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/60 to-transparent"></div>
                <div className="absolute inset-0 rounded-xl shadow-inner pointer-events-none"></div>
                <div className="relative z-10">
                  <h3 className="text-lg sm:text-xl font-semibold font-urbanist mb-1">
                    John Doe
                  </h3>
                  <p className="text-sm font-poppins italic mb-2">
                    Alumni 2022
                  </p>
                  <p className="text-sm font-poppins">
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Cumque, nisi.
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Section Kurikulum */}
      <div className="max-w-7xl mx-auto px-6 sm:px-10 mt-20">
        <h2 className="text-3xl sm:text-4xl font-bold font-urbanist text-center text-black mb-4">
          Kurikulum PPLG
        </h2>
        <p className="text-center text-black/80 font-poppins max-w-2xl mx-auto mb-12 text-sm sm:text-base">
          Kurikulum PPLG selalu update sesuai kebutuhan industri. Jadi, skill
          yang kamu dapet di sini langsung bisa dipake buat dunia nyata.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
              {
                title: "Pemrograman Dasar",
                desc: "Belajar dasar-dasar ngoding, gimana cara komputer nurutin perintah kita.",
              },
              {
                title: "Basis Data",
                desc: "Kenalan sama cara nyimpen data biar rapi, aman, dan gampang dicari lagi.",
              },
              {
                title: "Desain UI/UX",
                desc: "Bikin tampilan aplikasi yang nggak cuma bagus, tapi juga nyaman dipakai orang.",
              },
              {
                title: "Pengembangan Web",
                desc: "Belajar bikin website dari nol sampai jadi, yang bisa diakses siapa aja.",
              },
              {
                title: "Pengembangan Gim",
                desc: "Cobain serunya bikin game digital dari ide sederhana sampai bisa dimainkan.",
              },
            ].map((item, index) => (
            <div
              key={index}
              className="relative bg-white/10 backdrop-blur-lg rounded-2xl shadow-lg border border-white/20 p-6 overflow-hidden group hover:scale-[1.02] transition-transform duration-300"
            >
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#2AA197] to-[#ADEBDD] py-4 sm:py-14 border px-3 sm:px-8 shadow-xl text-white bg-opacity-80 pointer-events-none"></div>

              {/* Content */}
              <h3 className="text-xl font-bold font-urbanist text-white mb-3 relative z-10">
                {item.title}
              </h3>
              <p className="text-sm text-white/90 font-poppins leading-relaxed relative z-10">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Mitra Industri */}
      <div className="max-w-7xl mx-auto px-6 sm:px-10 mt-20 mb-10">
        <h2 className="text-3xl sm:text-4xl font-bold font-urbanist text-center text-black mb-4">
          Mitra Industri
        </h2>
        <p className="text-center text-black/80 font-poppins max-w-2xl mx-auto mb-12 text-sm sm:text-bas">
          Partner keren yang siap jadi jembatan kamu ke dunia kerja 
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6 items-center">
          {[
            "https://i0.wp.com/cikarastudio.com/wp-content/uploads/2022/10/Cikara-Logo.png?fit=1082%2C363&ssl=1",
            "https://inovindo.co.id/assets/images/720/logo-1655705615.png",
            "https://www.sti-group.co.id/wp-content/uploads/2021/10/STI.png",
            "https://agate.id/storage/2023/04/logo-white-agate.png",
          ].map((mitra, index) => (
            <img
              key={index}
              src={mitra}
              alt={`Mitra ${index + 1}`}
              className="w-full h-10 object-contain grayscale-100"
            />
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Beranda;
