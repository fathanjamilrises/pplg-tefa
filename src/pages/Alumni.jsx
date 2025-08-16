import Footer from "../components/Footer";
import GreenCard from "../components/GreenCard";
import GreenCard2 from "../components/GreenCard2";
import Navbar from "../components/Navbar";
 const dataAlumni = [
    {
      nama: "John Doe",
      jabatan: "Lorem Ipsum",
      perusahaan: "astacode",
      foto: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSyW1LFVLrTeSynKd6fZW2JFbbIwM3-jBJilg&s",
    },
    {
      nama: "John Doe",
      jabatan: "Lorem Ipsum",
      perusahaan: "astacode",
      foto: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSyW1LFVLrTeSynKd6fZW2JFbbIwM3-jBJilg&s",
    },
    {
      nama: "John Doe",
      jabatan: "Lorem Ipsum",
      perusahaan: "astacode",
      foto: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSyW1LFVLrTeSynKd6fZW2JFbbIwM3-jBJilg&s",
    },
]

const Alumni = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-100 via-white to-white">
      {/* Navbar */}
      <Navbar />
      {/* Header */}
      <div className="text-center px-4 pt-12">
        <h1 className="text-3xl md:text-4xl font-urbanist font-bold">Alumni</h1>
        <p className="mt-3 max-w-2xl mx-auto text-sm md:text-base opacity-80">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam
          vehicula, felis eget venenatis tincidunt, libero ipsum aliquam justo,
          in varius mauris est et ligula.
        </p>
      </div>
      {/* Card Alumni */}
      <div className="max-w-6xl mx-auto px-4 py-12 grid gap-8">
         {/* Grid bawah */}
        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3 justify-items-center">
          {dataAlumni.map((data, index) => (
            <GreenCard2 key={index} data={data} />
          ))}
        </div>
      </div>
     {/* Footer */}
     <Footer />
    </div>
  );
};

export default Alumni;
