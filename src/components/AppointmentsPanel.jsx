// src/components/AppointmentsPanel.jsx
import React, { useState } from 'react';

const AppointmentsPanel = () => {
  const [appointments, setAppointments] = useState([
    {
      id: 1,
      doctor: 'Dr. Michael Chen',
      specialty: 'Cardiology',
      date: '2024-02-15',
      time: '10:00 AM',
      status: 'confirmed',
      type: 'Follow-up'
    },
    {
      id: 2,
      doctor: 'Dr. Sarah Wilson',
      specialty: 'Dermatology',
      date: '2024-02-20',
      time: '2:30 PM',
      status: 'pending',
      type: 'Consultation'
    },
    {
      id: 3,
      doctor: 'Dr. James Rodriguez',
      specialty: 'Orthopedics',
      date: '2024-02-25',
      time: '11:15 AM',
      status: 'confirmed',
      type: 'Check-up'
    }
  ]);

  const [showBookingForm, setShowBookingForm] = useState(false);
  const [newAppointment, setNewAppointment] = useState({
    doctor: '',
    date: '',
    time: '',
    reason: ''
  });

  const handleBookAppointment = (e) => {
    e.preventDefault();
    const appointment = {
      id: appointments.length + 1,
      doctor: newAppointment.doctor,
      specialty: 'General',
      date: newAppointment.date,
      time: newAppointment.time,
      status: 'pending',
      type: newAppointment.reason
    };
    setAppointments([...appointments, appointment]);
    setNewAppointment({ doctor: '', date: '', time: '', reason: '' });
    setShowBookingForm(false);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'confirmed': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Appointments</h1>
            <p className="text-gray-600">Manage your medical appointments</p>
          </div>
          <button
            onClick={() => setShowBookingForm(true)}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
          >
            Book New Appointment
          </button>
        </div>
      </div>

      {/* Appointments List */}
      <div className="grid gap-4">
        {appointments.map((appointment) => (
          <div key={appointment.id} className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-4 mb-2">
                  <h3 className="text-lg font-semibold text-gray-900">{appointment.doctor}</h3>
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(appointment.status)}`}>
                    {appointment.status.charAt(0).toUpperCase() + appointment.status.slice(1)}
                  </span>
                </div>
                <p className="text-gray-600 mb-1">{appointment.specialty}</p>
                <p className="text-sm text-gray-500">{appointment.type}</p>
              </div>
              
              <div className="text-right">
                <p className="text-lg font-semibold text-gray-900">
                  {new Date(appointment.date).toLocaleDateString()}
                </p>
                <p className="text-gray-600">{appointment.time}</p>
              </div>

              <div className="flex gap-2">
                <button className="px-4 py-2 text-sm font-medium text-blue-600 hover:text-blue-800 border border-blue-600 rounded-lg transition-colors">
                  Reschedule
                </button>
                <button className="px-4 py-2 text-sm font-medium text-red-600 hover:text-red-800 border border-red-600 rounded-lg transition-colors">
                  Cancel
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Booking Modal */}
      {showBookingForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-lg max-w-md w-full p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Book New Appointment</h2>
            <form onSubmit={handleBookAppointment} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Doctor
                </label>
                <select
                  value={newAppointment.doctor}
                  onChange={(e) => setNewAppointment({...newAppointment, doctor: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                >
                  <option value="">Select a doctor</option>
                  <option value="Dr. Michael Chen">Dr. Michael Chen - Cardiology</option>
                  <option value="Dr. Sarah Wilson">Dr. Sarah Wilson - Dermatology</option>
                  <option value="Dr. James Rodriguez">Dr. James Rodriguez - Orthopedics</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Date
                </label>
                <input
                  type="date"
                  value={newAppointment.date}
                  onChange={(e) => setNewAppointment({...newAppointment, date: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Time
                </label>
                <input
                  type="time"
                  value={newAppointment.time}
                  onChange={(e) => setNewAppointment({...newAppointment, time: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Reason for Visit
                </label>
                <input
                  type="text"
                  value={newAppointment.reason}
                  onChange={(e) => setNewAppointment({...newAppointment, reason: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Brief description of symptoms"
                  required
                />
              </div>
              
              <div className="flex gap-3 pt-4">
                <button
                  type="submit"
                  className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-blue-700 transition-colors"
                >
                  Book Appointment
                </button>
                <button
                  type="button"
                  onClick={() => setShowBookingForm(false)}
                  className="flex-1 bg-gray-300 text-gray-700 py-2 px-4 rounded-lg font-medium hover:bg-gray-400 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AppointmentsPanel;