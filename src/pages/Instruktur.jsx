import Footer from "../components/Footer";
import GreenCard from "../components/GreenCard";
import Navbar from "../components/Navbar";

const Instruktur = () => {
  const dataInstruktur = [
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
    {
      nama: "John Doe",
      jabatan: "Lorem Ipsum",
      foto: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSyW1LFVLrTeSynKd6fZW2JFbbIwM3-jBJilg&s",
    },
  ];

  return (
    <div className="min-h-screen  bg-gradient-to-tr from-[#2A9D8F] to-[#25C499] font-poppins">
      {/* Navbar */}
      <Navbar />

      {/* Header */}
      <div className="text-center text-white px-4 pt-12">
        <h1 className="text-3xl md:text-4xl font-bold">Instruktur</h1>
        <p className="mt-3 max-w-2xl mx-auto text-sm md:text-base opacity-80">
          Kenalan sama instruktur kita — para practitioner dan guru yang asik
          ngajarnya. Mereka siap bantu kamu dari dasar sampe proyek nyata.
        </p>
      </div>

      {/* Grid Card Custom */}
      <div className="max-w-6xl mx-auto px-4 py-12 grid gap-8">
        {/* Satu card di atas */}
        <div className="flex justify-center">
          <GreenCard data={dataInstruktur[0]} />
        </div>

        {/* Satu card di tengah */}
        <div className="flex justify-center">
          <GreenCard data={dataInstruktur[1]} />
        </div>

        {/* Grid bawah */}
        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3 justify-items-center">
          {dataInstruktur.slice(2).map((data, index) => (
            <GreenCard key={index} data={data} />
          ))}
        </div>
      </div>
      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Instruktur;
