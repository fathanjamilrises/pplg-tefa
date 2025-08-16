import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

const Outfit = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-100 via-white to-white">
    {/* Navbar */}
      <Navbar />

      {/* Header */}
      <div className="text-center px-4 pt-12">
        <h1 className="text-3xl md:text-4xl font-urbanist font-bold">Outfit</h1>
        <p className="mt-3 max-w-2xl mx-auto text-sm md:text-base opacity-80">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam
          vehicula, felis eget venenatis tincidunt, libero ipsum aliquam justo,
          in varius mauris est et ligula.
        </p>
      </div>
      {/* Footer */}
    </div>
  );
};

export default Outfit;
