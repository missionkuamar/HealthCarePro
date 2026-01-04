// src/components/MedicalRecords.jsx
import React, { useState } from 'react';

const MedicalRecords = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const medicalRecords = [
    {
      id: 1,
      title: 'Blood Test Results',
      date: '2024-01-15',
      category: 'lab',
      doctor: 'Dr. Michael Chen',
      status: 'completed',
      description: 'Complete blood count and metabolic panel'
    },
    {
      id: 2,
      title: 'Cardiology Consultation',
      date: '2024-01-10',
      category: 'consultation',
      doctor: 'Dr. Michael Chen',
      status: 'completed',
      description: 'Follow-up consultation for heart condition'
    },
    {
      id: 3,
      title: 'MRI Scan - Brain',
      date: '2024-01-05',
      category: 'imaging',
      doctor: 'Dr. Sarah Wilson',
      status: 'completed',
      description: 'Magnetic resonance imaging of the brain'
    },
    {
      id: 4,
      title: 'Prescription Renewal',
      date: '2024-01-03',
      category: 'prescription',
      doctor: 'Dr. James Rodriguez',
      status: 'active',
      description: 'Blood pressure medication renewal'
    },
    {
      id: 5,
      title: 'Vaccination Record',
      date: '2023-12-20',
      category: 'immunization',
      doctor: 'Dr. Sarah Wilson',
      status: 'completed',
      description: 'Annual flu vaccination'
    }
  ];

  const categories = [
    { id: 'all', label: 'All Records', count: medicalRecords.length },
    { id: 'lab', label: 'Lab Results', count: medicalRecords.filter(r => r.category === 'lab').length },
    { id: 'consultation', label: 'Consultations', count: medicalRecords.filter(r => r.category === 'consultation').length },
    { id: 'imaging', label: 'Imaging', count: medicalRecords.filter(r => r.category === 'imaging').length },
    { id: 'prescription', label: 'Prescriptions', count: medicalRecords.filter(r => r.category === 'prescription').length },
    { id: 'immunization', label: 'Immunizations', count: medicalRecords.filter(r => r.category === 'immunization').length }
  ];

  const filteredRecords = medicalRecords.filter(record => {
    const matchesCategory = activeCategory === 'all' || record.category === activeCategory;
    const matchesSearch = record.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         record.doctor.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         record.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const getCategoryColor = (category) => {
    const colors = {
      lab: 'bg-purple-100 text-purple-800',
      consultation: 'bg-blue-100 text-blue-800',
      imaging: 'bg-green-100 text-green-800',
      prescription: 'bg-orange-100 text-orange-800',
      immunization: 'bg-pink-100 text-pink-800'
    };
    return colors[category] || 'bg-gray-100 text-gray-800';
  };

  const getStatusColor = (status) => {
    return status === 'completed' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Medical Records</h1>
        <p className="text-gray-600">Access and manage your complete medical history</p>
      </div>

      {/* Search and Filter */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Search */}
          <div className="flex-1">
            <div className="relative">
              <input
                type="text"
                placeholder="Search records, doctors, or descriptions..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </div>
          </div>

          {/* Download Button */}
          <button className="lg:w-auto w-full bg-green-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-green-700 transition-colors flex items-center justify-center space-x-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <span>Export Records</span>
          </button>
        </div>

        {/* Category Filters */}
        <div className="flex overflow-x-auto space-x-2 mt-4 pb-2 -mx-2 px-2">
          {categories.map(category => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`flex-shrink-0 px-4 py-2 rounded-lg font-medium text-sm transition-colors ${
                activeCategory === category.id
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {category.label} ({category.count})
            </button>
          ))}
        </div>
      </div>

      {/* Records Grid */}
      <div className="grid gap-4">
        {filteredRecords.map(record => (
          <div key={record.id} className="bg-white rounded-xl shadow-sm p-6 border border-gray-200 hover:shadow-md transition-shadow">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <h3 className="text-lg font-semibold text-gray-900">{record.title}</h3>
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getCategoryColor(record.category)}`}>
                    {record.category.charAt(0).toUpperCase() + record.category.slice(1)}
                  </span>
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(record.status)}`}>
                    {record.status.charAt(0).toUpperCase() + record.status.slice(1)}
                  </span>
                </div>
                
                <p className="text-gray-600 mb-2">{record.description}</p>
                
                <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
                  <div className="flex items-center space-x-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                    <span>{record.doctor}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <span>{new Date(record.date).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>

              <div className="flex space-x-2">
                <button className="px-4 py-2 text-sm font-medium text-blue-600 hover:text-blue-800 border border-blue-600 rounded-lg transition-colors">
                  View Details
                </button>
                <button className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-800 border border-gray-600 rounded-lg transition-colors">
                  Download
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredRecords.length === 0 && (
        <div className="bg-white rounded-xl shadow-sm p-12 text-center">
          <svg className="w-16 h-16 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No records found</h3>
          <p className="text-gray-600 mb-4">Try adjusting your search or filter criteria</p>
          <button
            onClick={() => { setSearchTerm(''); setActiveCategory('all'); }}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors"
          >
            Clear Filters
          </button>
        </div>
      )}
    </div>
  );
};

export default MedicalRecords;