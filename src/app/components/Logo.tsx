export default function Logo() {
  return (
    <a href="#hero" className="flex items-center gap-2 group">
      <div className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-sm font-bold shadow-md shadow-blue-500/20 bg-gradient-to-br from-blue-500 to-indigo-600 group-hover:shadow-blue-500/40 transition-shadow">
        AB
      </div>
      <span
        className="font-semibold text-sm tracking-tight"
        style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
      >
        Aya Belghazi
      </span>
    </a>
  );
}