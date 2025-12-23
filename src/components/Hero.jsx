const Hero = () => (
    <div className="pt-28 pb-16 px-6 text-center bg-gradient-to-b from-blue-50 to-white">
    <span className="bg-emerald-100 text-emerald-700 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest">
      Smart Clinic Assistant
    </span>
    <h1 className="mt-6 text-4xl md:text-6xl font-extrabold text-slate-900 leading-tight">
      More Patients. <span className="text-blue-600">Less Phone Calls.</span>
    </h1>
    <p className="mt-4 text-slate-600 max-w-2xl mx-auto text-lg md:text-xl">
      WhatsApp Appointment System for Clinics. Patients directly WhatsApp par appointment book kartay hain — **staff ka load kam hota hai.**
    </p>
    <div className="mt-10">
       <a href="#book" className="bg-emerald-500 text-white px-10 py-4 rounded-full font-bold text-lg shadow-lg shadow-emerald-200 hover:bg-emerald-600 transition-all transform hover:scale-105">
         WhatsApp Appointment Now
       </a>
    </div>
  </div>
  );
  export default Hero;