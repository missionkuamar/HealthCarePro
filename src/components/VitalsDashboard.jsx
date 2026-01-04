// src/components/VitalsDashboard.jsx
import React, { useState, useEffect } from 'react';

const VitalsDashboard = () => {
  const [vitals, setVitals] = useState({});
  const [trendData, setTrendData] = useState({});

  useEffect(() => {
    // Mock vitals data
    setVitals({
      heartRate: { value: 72, unit: 'bpm', status: 'normal', trend: 'stable' },
      bloodPressure: { value: '120/80', unit: 'mmHg', status: 'normal', trend: 'stable' },
      temperature: { value: 98.6, unit: '°F', status: 'normal', trend: 'stable' },
      oxygen: { value: 98, unit: '%', status: 'normal', trend: 'stable' },
      glucose: { value: 95, unit: 'mg/dL', status: 'normal', trend: 'improving' },
      weight: { value: 68, unit: 'kg', status: 'normal', trend: 'stable' }
    });

    // Mock trend data
    setTrendData({
      heartRate: [72, 75, 70, 68, 72, 74, 72],
      labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Today']
    });
  }, []);

  const getStatusColor = (status) => {
    switch (status) {
      case 'critical': return 'bg-red-100 text-red-800 border-red-200';
      case 'warning': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'normal': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getTrendIcon = (trend) => {
    switch (trend) {
      case 'improving': return '↗️';
      case 'declining': return '↘️';
      case 'stable': return '→';
      default: return '→';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Health Dashboard</h1>
        <p className="text-gray-600">Real-time monitoring of your vital signs</p>
      </div>

      {/* Vitals Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {Object.entries(vitals).map(([key, data]) => (
          <div key={key} className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide">
                {key.split(/(?=[A-Z])/).join(' ')}
              </h3>
              <span className="text-lg">{getTrendIcon(data.trend)}</span>
            </div>
            
            <div className="flex items-baseline mb-2">
              <span className="text-3xl font-bold text-gray-900 mr-2">
                {data.value}
              </span>
              <span className="text-gray-500">{data.unit}</span>
            </div>
            
            <div className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getStatusColor(data.status)}`}>
              {data.status.charAt(0).toUpperCase() + data.status.slice(1)}
            </div>
          </div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Heart Rate Chart */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Heart Rate Trend</h3>
          <div className="h-48 flex items-end space-x-1">
            {trendData.heartRate?.map((value, index) => (
              <div key={index} className="flex flex-col items-center flex-1">
                <div
                  className="bg-blue-500 rounded-t w-full transition-all duration-300 hover:bg-blue-600"
                  style={{ height: `${(value / 100) * 80}%` }}
                />
                <span className="text-xs text-gray-500 mt-1">
                  {trendData.labels?.[index]}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
          <div className="space-y-3">
            {[
              { time: '2 hours ago', activity: 'Blood pressure recorded', type: 'vital' },
              { time: '4 hours ago', activity: 'Medication taken', type: 'medication' },
              { time: '1 day ago', activity: 'Appointment with Dr. Chen', type: 'appointment' },
              { time: '2 days ago', activity: 'Lab results updated', type: 'results' }
            ].map((item, index) => (
              <div key={index} className="flex items-center p-3 bg-gray-50 rounded-lg">
                <div className={`w-2 h-2 rounded-full mr-3 ${
                  item.type === 'vital' ? 'bg-green-500' :
                  item.type === 'medication' ? 'bg-blue-500' :
                  item.type === 'appointment' ? 'bg-purple-500' : 'bg-orange-500'
                }`} />
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">{item.activity}</p>
                  <p className="text-xs text-gray-500">{item.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default VitalsDashboard;