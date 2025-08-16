const GlassCard = ({ data }) => (
  <div className="rounded-xl overflow-hidden shadow-lg border border-white/30 bg-white/10 backdrop-blur-md w-64">
    <img src={data.foto} alt={data.nama} className="w-full h-56 object-cover" />
    <div className=" bg-white/25 border border-white/40 backdrop-blur-lg backdrop-saturate-150 drop-shadow-md relative p-4 text-center">
      <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-white/5 rounded-xl pointer-events-none"></div>
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/60 to-transparent"></div>
      <div className="absolute inset-0 rounded-xl shadow-inner pointer-events-none"></div>
      <h3 className="text-lg font-semibold text-white">{data.nama}</h3>
      <p className="text-sm text-white/80">{data.juara}</p>
    </div>
  </div>
);

export default GlassCard;
