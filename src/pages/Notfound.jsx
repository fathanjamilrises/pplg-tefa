import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-100 via-white to-white flex items-center justify-center px-6">
      {/* Glassmorphism Container */}
      <div className=" p-10 text-center ">
        <h1 className="text-8xl sm:text-9xl font-bold font-urbanist bg-gradient-to-r from-[#2AA197] to-[#ADEBDD] bg-clip-text text-transparent">
          404
        </h1>
        <p className="text-lg sm:text-2xl font-poppins text-[#2AA197] mt-4">
          Wah, gak nemu nih — halaman yang kamu cari nggak ketemu.
        </p>

        <Link
          to="/"
          className="mt-8 inline-block px-6 py-3 rounded-full bg-gradient-to-r from-[#2AA197] to-[#ADEBDD] text-white font-semibold font-poppins hover:opacity-90 transition"
        >
          Kembali ke Beranda
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
