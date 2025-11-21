import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const Profil = () => {
  return (
    <div className="min-h-screen bg-gradient-to-tr from-[#2A9D8F] to-[#25C499] font-poppins">
      {/* Navbar */}
      <Navbar />

      {/* Bagian Profil */}
      <div className="max-w-6xl mx-auto px-6 py-20 text-white">
        <h1 className="text-4xl font-bold font-urbanist text-center mb-12">
          Profil
        </h1>
        <div className="grid md:grid-cols-2 gap-10">
          {/* Card Gambar */}
          <div className="bg-white/20 backdrop-blur-lg rounded-xl shadow-lg h-48 border border-white/30"></div>

          {/* Deskripsi */}
          <p className="text-sm md:text-lg leading-relaxed">
            PPLG itu singkatnya jurusan buat yang doyan ngoding dan bikin game
            di SMKN&nbsp;4 Tasikmalaya — udah jalan sejak 2014 (dulu RPL).
            <br />
            <br />
            Kalo dalam Bahasa Inggris namanya{" "}
            <span className="font-semibold">
              Software and Game Development
            </span>{" "}
            (SGD). Di sini kamu bakal nyobain tiga fokus seru:{" "}
            <span className="font-semibold">Software Development</span>,{" "}
            <span className="font-semibold">Game Development</span>, dan{" "}
            <span className="font-semibold">SIJA</span> — intinya siapin skill
            biar bisa ngembangin aplikasi, game, atau sistem yang kece.
          </p>
        </div>
      </div>

      {/* Makna Logo */}
      <div className="max-w-6xl mx-auto px-6 py-20 text-white">
        <h2 className="text-3xl md:text-4xl font-bold text-center font-urbanist mb-12">
          Makna Logo PPLG
        </h2>

        <div className="bg-white/20 backdrop-blur-lg rounded-2xl shadow-lg border border-white/30 p-6 md:p-10">
          <div className="grid md:grid-cols-2 gap-8 items-start">
            {/* Kiri: Logo */}
            <div className="flex justify-center items-center">
              <img
                src="https://pboshowcase.netlify.app/_nuxt/PPLG.8a23c6ac.png"
                alt="Logo PPLG"
                className="w-40 sm:w-52 md:w-64 drop-shadow-lg mt-10"
              />
            </div>

            {/* Kanan: Penjelasan */}
            <div className="space-y-4 text-sm sm:text-base leading-relaxed">
              <p>
                <span className="font-bold">P</span> = <b>PPLG</b> — singkatan
                dari Pengembangan Perangkat Lunak & Gim, dan ya, inti dari
                programming juga.
              </p>
              <p>
                Bentuk <b>P</b>nya digabungin antara <b>persegi</b> dan
                <b> lingkaran</b> — ngasih tau kalau desain dan logika itu
                dimulai dari hal simpel sebelum jadi sesuatu yang keren.
              </p>
              <p>
                <b>Transparan</b> di logo nunjukin budaya kita: open,
                kolaboratif, dan suka ngebangun proyek bareng.
              </p>

              <div>
                <h3 className="font-semibold text-lg mb-2">Warna</h3>
                <ul className="list-disc list-inside space-y-1">
                  <li>
                    <span className="font-bold">Hijau</span> = Tumbuh &
                    berkembang (progress terus)
                  </li>
                  <li>
                    <span className="font-bold">Biru</span> = Kepercayaan &
                    stabilitas (bisa diandalkan)
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold text-lg mb-2">Ciri Khas</h3>
                <ul className="list-disc list-inside space-y-1">
                  <li>P miring 11.5° (buat gaya)</li>
                  <li>Ujung huruf P rounded biar ramah</li>
                  <li>Bayangan transparan — feel modern</li>
                  <li>
                    Bentuknya juga ngingetin game klasik <b>Pong</b> — nod ke
                    sejarah gaming.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Visi & Misi */}
      <div className="max-w-6xl mx-auto px-6 pb-20 grid md:grid-cols-2 gap-8">
        <div className=" bg-white/25 border border-white/40 backdrop-blur-lg backdrop-saturate-150 drop-shadow-md rounded-xl shadow-lg px-4 py-8 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-white/5 rounded-xl pointer-events-none"></div>
          <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/60 to-transparent"></div>
          <div className="absolute inset-0 rounded-xl shadow-inner pointer-events-none"></div>
          <div className="relative z-10">
            <h2 className="text-2xl font-bold mb-4 text-white">VISI</h2>
            <p className="text-white">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed
              consectetur massa sed lorem imperdiet, non tincidunt ligula
              tincidunt.
            </p>
          </div>
        </div>
        <div className=" bg-white/25 border border-white/40 backdrop-blur-lg backdrop-saturate-150 drop-shadow-md rounded-xl shadow-lg px-4 py-8 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-white/5 rounded-xl pointer-events-none"></div>
          <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/60 to-transparent"></div>
          <div className="absolute inset-0 rounded-xl shadow-inner pointer-events-none"></div>
          <div className="relative z-10">
            <h2 className="text-2xl font-bold mb-4 text-white">MISI</h2>
            <p className="text-white">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed
              consectetur massa sed lorem imperdiet, non tincidunt ligula
              tincidunt.
            </p>
          </div>
        </div>
      </div>

      {/* Program Keahlian */}
      <div
        className="relative bg-white py-20"
        style={{
          clipPath: "polygon(0 0, 100% 4%, 100% 100%, 0% 100%)",
        }}
      >
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12 text-black">
            Program Keahlian
          </h2>

          {/* Program 1 */}
          <div className="bg-gradient-to-br from-[#2AA197] to-[#3CD3AD] text-white rounded-xl p-6 flex flex-col sm:flex-row items-center sm:items-start justify-between gap-4 sm:gap-6 mb-8 shadow-lg">
            <div className="text-center sm:text-left">
              <h3 className="text-lg sm:text-xl font-bold font-urbanist">
                Pengembangan Perangkat Lunak
              </h3>
              <p className="text-sm sm:text-base mt-2">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                Vestibulum bibendum felis ac augue dignissim.
              </p>
            </div>
            <img
              src="/images/software.png"
              alt="Pengembangan Perangkat Lunak"
              className="w-24 h-24 sm:w-28 sm:h-28 object-cover rounded-lg"
            />
          </div>

          {/* Program 2 */}
          <div className="bg-gradient-to-br from-[#2AA197] to-[#3CD3AD] text-white rounded-xl p-6 flex flex-col sm:flex-row items-center sm:items-start justify-between gap-4 sm:gap-6 shadow-lg">
            <div className="text-center sm:text-left">
              <h3 className="text-lg sm:text-xl font-bold font-urbanist">
                Pengembangan Gim
              </h3>
              <p className="text-sm sm:text-base mt-2">
                lorem ipsum dolor sit amet, consectetur adipiscing elit.
                Vestibulum bibendum felis ac augue dignissim.
              </p>
            </div>
            <img
              src="/images/game.png"
              alt="Pengembangan Gim"
              className="w-24 h-24 sm:w-28 sm:h-28 object-cover rounded-lg"
            />
          </div>
        </div>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Profil;
