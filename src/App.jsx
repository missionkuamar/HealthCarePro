// src/App.jsx
import React, { useState, useEffect } from 'react';
import PatientHeader from './components/PatientHeader';
import PatientSidebar from './components/PatientSidebar';
import VitalsDashboard from './components/VitalsDashboard';
import AppointmentsPanel from './components/AppointmentsPanel';
import MedicalRecords from './components/MedicalRecords';
import DoctorChat from './components/DoctorChat';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [patientData, setPatientData] = useState(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // Mock patient data
    setPatientData({
      name: "Sarah Johnson",
      age: 42,
      gender: "Female",
      bloodType: "O+",
      lastVisit: "2024-01-15",
      primaryDoctor: "Dr. Michael Chen"
    });

    // Responsive check
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <VitalsDashboard />;
      case 'appointments':
        return <AppointmentsPanel />;
      case 'records':
        return <MedicalRecords />;
      case 'chat':
        return <DoctorChat />;
      default:
        return <VitalsDashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <PatientHeader patientData={patientData} />
      <div className="flex">
        <PatientSidebar 
          activeTab={activeTab} 
          setActiveTab={setActiveTab}
          isMobile={isMobile}
        />
        <main className="flex-1 p-4 md:p-6 lg:p-8">
          {renderContent()}
        </main>
      </div>
    </div>
  );
}

export default App;