import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TriageForm from './components/TriageForm';
import InfoSection from './components/InfoSection';
import Footer from './components/Footer';
import Loader from './components/Loader';

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => setLoading(false), 1000); // Loader disappears after 2 seconds
  }, []);

  if (loading) return <Loader />;

  return (
    <div className="min-h-screen bg-white font-sans selection:bg-emerald-100">
      <Navbar />
      <main>
        <Hero />
        <TriageForm />
        <InfoSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;