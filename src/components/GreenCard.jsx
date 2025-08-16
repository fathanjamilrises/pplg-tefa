const GreenCard = ({ data }) => (
  <div className="rounded-xl overflow-hidden shadow-lg border border-white/30 bg-white/10 backdrop-blur-md w-64">
    <img
      src={data.foto}
      alt={data.nama}
      className="w-full h-56 object-cover"
    />
    <div className="bg-gradient-to-r from-[#2AA197] to-[#3CD3AD] p-4 text-center font-poppins">
      <h3 className="text-lg font-semibold text-white">{data.nama}</h3>
      <p className="text-sm text-white/80">{data.jabatan}</p>
    </div>
  </div>
);

export default GreenCard;
