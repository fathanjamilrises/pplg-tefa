import React from 'react'

const Footer = () => {
  return (
    <footer className="relative text-white">
      {/* Background transparan dengan glassmorphism */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#2AA197]/80 to-[#3CD3AD]/80 backdrop-blur-xl border-t border-white/20 z-0"></div>

      <div className="relative z-10 max-w-full mx-auto">
        <div className="p-6 sm:p-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {/* Kolom 1 */}
            <div>
            <div className='flex gap-3'>
              <img
                src="https://pboshowcase.netlify.app/_nuxt/PPLG.8a23c6ac.png"
                alt="Logo PPLG SMKN 4 Tasikmalaya"
                className="w-6 mb-4"
              />
               <h3 className="text-xl sm:text-2xl font-bold font-urbanist mb-3">
                PPLG
              </h3>
            </div>
             
              <p className="font-poppins text-sm leading-relaxed">
                Pengembangan Perangkat Lunak dan Gim adalah jurusan yang
                berfokus pada pengembangan aplikasi, perangkat lunak, dan game.
              </p>
            </div>

            {/* Kolom 2 */}
            <div>
              <h4 className="text-lg sm:text-xl font-semibold font-urbanist mb-3">
                Menu
              </h4>
              <ul className="space-y-2 text-sm font-poppins">
                <li>
                  <a href="#" className="hover:text-black transition">
                    Beranda
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-black transition">
                    Profil
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-black transition">
                    Instruktur
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-black transition">
                    Organisasi
                  </a>
                </li>
              </ul>
            </div>

            {/* Kolom 3 */}
            <div>
              <h4 className="text-lg sm:text-xl font-semibold font-urbanist mb-3">
                Kontak
              </h4>
              <p className="font-poppins text-sm">SMKN 4 Tasikmalaya</p>
              <p className="font-poppins text-sm">
                Jl. Depok, Cibeuti, Kec. Kawalu
              </p>
              <p className="font-poppins text-sm">
                Email: pplg@smkn4tsm.sch.id
              </p>
            </div>
          </div>

          {/* Garis pemisah */}
          <div className="border-t border-white/30 mt-10 pt-4 text-center text-sm font-poppins">
            &copy; {new Date().getFullYear()} PPLG SMKN 4 Tasikmalaya. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
