import React, { useState } from 'react';
const TriageForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    problem: 'General Issue',
    time: '',
    visitType: 'First Visit'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const docNumber = "923001234567"; // Clinic Official Number
    
    // Structured Message for Doctor's Ease
    const message = `*NEW APPOINTMENT REQUEST*%0A%0A` +
                    `*Assalam o Alaikum*%0A` +
                    `*Name:* ${formData.name}%0A` +
                    `*Phone:* ${formData.phone}%0A` +
                    `*Problem:* ${formData.problem}%0A` +
                    `*Time:* ${formData.time}%0A` +
                    `*Type:* ${formData.visitType}`;
                    
    window.open(`https://wa.me/${docNumber}?text=${message}`, '_blank');
  };

  return (
    <section id="book" className="py-16 bg-white">
      <div className="max-w-xl mx-auto p-8 bg-slate-50 rounded-[2.5rem] shadow-xl border border-blue-100">
        <h2 className="text-2xl font-bold text-slate-800 mb-2 text-center text-balance">Book Appointment</h2>
        <p className="text-slate-500 text-center mb-8 text-sm italic">Fill this form to generate your WhatsApp message</p>
        
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input 
              required
              placeholder="Patient Full Name"
              type="text" 
              className="w-full p-4 rounded-2xl border border-slate-200 focus:ring-2 focus:ring-blue-400 outline-none transition"
              onChange={(e) => setFormData({...formData, name: e.target.value})}
            />
            <input 
              required
              placeholder="Mobile Number"
              type="tel" 
              className="w-full p-4 rounded-2xl border border-slate-200 focus:ring-2 focus:ring-blue-400 outline-none transition"
              onChange={(e) => setFormData({...formData, phone: e.target.value})}
            />
          </div>

          <select 
            className="w-full p-4 rounded-2xl border border-slate-200 focus:ring-2 focus:ring-blue-400 outline-none bg-white"
            onChange={(e) => setFormData({...formData, problem: e.target.value})}
          >
            <option>Skin Problem</option>
            <option>Dental Checkup</option>
            <option>Back/Body Pain</option>
            <option>Flu / Fever</option>
            <option>Other / General</option>
          </select>

          <div className="flex items-center gap-6 p-4 bg-white rounded-2xl border border-slate-100">
             <label className="text-sm font-bold text-slate-500">Visit Type:</label>
             <label className="flex items-center gap-2 text-sm cursor-pointer">
               <input type="radio" name="vtype" value="First Visit" defaultChecked onChange={(e) => setFormData({...formData, visitType: e.target.value})} /> First Visit
             </label>
             <label className="flex items-center gap-2 text-sm cursor-pointer">
               <input type="radio" name="vtype" value="Follow-up" onChange={(e) => setFormData({...formData, visitType: e.target.value})} /> Follow-up
             </label>
          </div>

          <input 
            required
            type="time" 
            className="w-full p-4 rounded-2xl border border-slate-200 focus:ring-2 focus:ring-blue-400 outline-none"
            onChange={(e) => setFormData({...formData, time: e.target.value})}
          />

          <button className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-5 rounded-2xl shadow-lg shadow-emerald-200 transition-all">
            Confirm on WhatsApp →
          </button>
        </form>
      </div>
    </section>
  );
};

export default TriageForm;