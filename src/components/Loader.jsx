import Logo from "./Logo";

const Loader = () => (
    <div className="fixed inset-0 bg-slate-50 flex flex-col items-center justify-center z-50">
      <div className="relative flex items-center justify-center mb-4">
        {/* Outer Rotating Ring */}
        <div className="absolute w-24 h-24 border-4 border-emerald-100 border-t-emerald-500 rounded-full animate-spin"></div>
        {/* Inner Pulsing Shield */}
        <div className="relative animate-pulse">
          <Logo className="w-12 h-12" />
        </div>
      </div>
      <h2 className="text-slate-800 font-bold tracking-[0.2em] text-sm animate-pulse">
        SMART CLINIC
      </h2>
    </div>
  );
  export default Loader;