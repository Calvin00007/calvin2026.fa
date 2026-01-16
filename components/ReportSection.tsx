
import React, { useState, useMemo } from 'react';
import { Payment, ServiceRecord, Car, Service } from '../types';
import { CURRENCY, Icons } from '../constants';

interface ReportSectionProps {
  payments: Payment[];
  records: ServiceRecord[];
  cars: Car[];
  services: Service[];
}

const ReportSection: React.FC<ReportSectionProps> = ({ payments, records, cars, services }) => {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);

  const reportData = useMemo(() => {
    return payments
      .filter(p => p.paymentDate === selectedDate)
      .map(p => {
        const record = records.find(r => r.recordNumber === p.recordNumber);
        const car = cars.find(c => c.plateNumber === record?.plateNumber);
        const service = services.find(s => s.serviceCode === record?.serviceCode);
        return {
          carPlate: record?.plateNumber || 'N/A',
          carModel: car?.model || 'Unknown',
          serviceName: service?.serviceName || 'Unknown',
          amount: p.amountPaid,
          id: p.paymentNumber
        };
      });
  }, [selectedDate, payments, records, cars, services]);

  const dailyTotal = reportData.reduce((sum, item) => sum + item.amount, 0);

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Daily Sales Reports</h2>
          <p className="text-gray-500 mt-2">View financial summaries for specific dates.</p>
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-xs font-bold text-gray-400 uppercase">Select Date</label>
          <input
            type="date"
            className="px-4 py-2 border rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none bg-white font-semibold"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="px-6 py-4 border-b flex justify-between items-center bg-gray-50/50">
            <h3 className="font-bold">Transaction List</h3>
            <button 
              onClick={() => window.print()} 
              className="text-xs font-bold flex items-center gap-1 text-emerald-600 hover:text-emerald-700"
            >
              <Icons.Printer /> Print Report
            </button>
          </div>
          <table className="w-full text-left">
            <thead className="bg-gray-50 text-gray-500 font-semibold text-xs uppercase tracking-wider">
              <tr>
                <th className="px-6 py-3">Car Plate</th>
                <th className="px-6 py-3">Service</th>
                <th className="px-6 py-3 text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {reportData.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="font-bold text-gray-900">{item.carPlate}</div>
                    <div className="text-[10px] text-gray-400">{item.carModel}</div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">{item.serviceName}</td>
                  <td className="px-6 py-4 text-right font-bold text-emerald-700">
                    {item.amount.toLocaleString()} {CURRENCY}
                  </td>
                </tr>
              ))}
              {reportData.length === 0 && (
                <tr>
                  <td colSpan={3} className="px-6 py-12 text-center text-gray-400 italic">
                    No transactions recorded for this date.
                  </td>
                </tr>
              )}
            </tbody>
            {reportData.length > 0 && (
              <tfoot className="bg-emerald-50/30 font-bold">
                <tr>
                  <td colSpan={2} className="px-6 py-4 text-emerald-800">Total Revenue</td>
                  <td className="px-6 py-4 text-right text-emerald-900 text-lg">
                    {dailyTotal.toLocaleString()} {CURRENCY}
                  </td>
                </tr>
              </tfoot>
            )}
          </table>
        </div>

        <div className="space-y-6">
          <div className="bg-emerald-900 text-white p-6 rounded-2xl shadow-lg relative overflow-hidden">
            <div className="relative z-10">
              <p className="text-emerald-400 text-sm font-bold uppercase mb-1">Day Summary</p>
              <h4 className="text-3xl font-black mb-4">
                {dailyTotal.toLocaleString()} <span className="text-lg opacity-60 font-medium">{CURRENCY}</span>
              </h4>
              <div className="space-y-2 text-sm text-emerald-100/80">
                <div className="flex justify-between">
                  <span>Transactions:</span>
                  <span className="font-bold text-white">{reportData.length}</span>
                </div>
                <div className="flex justify-between">
                  <span>Avg per Job:</span>
                  <span className="font-bold text-white">
                    {reportData.length ? Math.round(dailyTotal / reportData.length).toLocaleString() : 0} {CURRENCY}
                  </span>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-10 -right-10 opacity-10">
              <Icons.Report />
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <h4 className="font-bold mb-4 text-gray-900">Popular Services Today</h4>
            <div className="space-y-3">
              {Array.from(new Set(reportData.map(i => i.serviceName))).map(name => {
                const count = reportData.filter(i => i.serviceName === name).length;
                return (
                  <div key={name} className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">{name}</span>
                    <span className="font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">{count}</span>
                  </div>
                );
              })}
              {reportData.length === 0 && <p className="text-gray-400 text-xs text-center py-2 italic">No data available.</p>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportSection;
