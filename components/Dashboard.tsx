
import React from 'react';
import { Car, ServiceRecord, Payment } from '../types';
import { CURRENCY } from '../constants';

interface DashboardProps {
  cars: Car[];
  records: ServiceRecord[];
  payments: Payment[];
}

const Dashboard: React.FC<DashboardProps> = ({ cars, records, payments }) => {
  const totalRevenue = payments.reduce((acc, p) => acc + p.amountPaid, 0);
  const totalRepairs = records.length;
  const totalCars = cars.length;

  const stats = [
    { label: 'Total Revenue', value: `${totalRevenue.toLocaleString()} ${CURRENCY}`, color: 'bg-emerald-100 text-emerald-700', icon: '💰' },
    { label: 'Cars Registered', value: totalCars, color: 'bg-blue-100 text-blue-700', icon: '🚗' },
    { label: 'Repair Jobs', value: totalRepairs, color: 'bg-purple-100 text-purple-700', icon: '🔧' },
    { label: 'Unpaid Records', value: records.length - payments.length, color: 'bg-red-100 text-red-700', icon: '⚠️' },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-gray-900">Dashboard Overview</h2>
        <p className="text-gray-500 mt-2">Welcome back to SmartPark Management System.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm font-medium text-gray-500">{stat.label}</p>
                <p className="text-2xl font-bold mt-1 text-gray-900">{stat.value}</p>
              </div>
              <div className={`w-10 h-10 rounded-xl ${stat.color} flex items-center justify-center text-xl`}>
                {stat.icon}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-bold mb-4">Recent Car Registrations</h3>
          <div className="space-y-4">
            {cars.slice(-5).reverse().map((car) => (
              <div key={car.plateNumber} className="flex items-center justify-between py-2 border-b last:border-0">
                <div>
                  <p className="font-semibold">{car.plateNumber}</p>
                  <p className="text-xs text-gray-500">{car.model} ({car.manufacturingYear})</p>
                </div>
                <span className="px-2 py-1 bg-gray-100 rounded text-xs text-gray-600 font-medium">
                  {car.type}
                </span>
              </div>
            ))}
            {cars.length === 0 && <p className="text-gray-400 text-center py-4">No cars registered yet.</p>}
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-bold mb-4">Recent Payments</h3>
          <div className="space-y-4">
            {payments.slice(-5).reverse().map((pay) => (
              <div key={pay.paymentNumber} className="flex items-center justify-between py-2 border-b last:border-0">
                <div>
                  <p className="font-semibold text-emerald-600">{pay.amountPaid.toLocaleString()} {CURRENCY}</p>
                  <p className="text-xs text-gray-500">{pay.paymentDate}</p>
                </div>
                <span className="text-xs text-gray-400 font-medium">#{pay.paymentNumber}</span>
              </div>
            ))}
            {payments.length === 0 && <p className="text-gray-400 text-center py-4">No payments recorded yet.</p>}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
