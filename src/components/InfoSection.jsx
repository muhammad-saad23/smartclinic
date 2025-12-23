import Logo from "./Logo";


const InfoSection = () => {
    const instructions = [
      { 
        id: "01", 
        title: "Consultation Fee", 
        desc: "PKR 2,000 via Cash or JazzCash at the reception desk.",
        color: "from-blue-500 to-blue-600" 
      },
      { 
        id: "02", 
        title: "Arrival Time", 
        desc: "Please arrive 15 mins early for profile registration.",
        color: "from-emerald-500 to-emerald-600" 
      },
      { 
        id: "03", 
        title: "Required Docs", 
        desc: "Bring your CNIC and previous medical history/reports.",
        color: "from-blue-600 to-indigo-600" 
      }
    ];
  
    return (
        <section className="py-20 bg-slate-900 text-white">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-6">Why Patients Trust This Clinic</h2>
            <div className="space-y-4">
              {[
                "Experienced & Certified Specialist Doctor",
                "Clean, Safe & Comfortable Environment",
                "Same-day WhatsApp Appointments",
                "Convenient Location in [Your Area Name]"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="bg-emerald-500 p-1 rounded-full text-white">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" /></svg>
                  </div>
                  <span className="text-slate-300 font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-white/5 p-8 rounded-3xl border border-white/10 text-center">
             <p className="text-emerald-400 font-bold text-4xl mb-2">98%</p>
             <p className="text-slate-400">Patient Satisfaction Rate</p>
          </div>
        </div>
      </section>
    );
  };
  export default InfoSection;