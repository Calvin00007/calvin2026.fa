
import React, { useState } from 'react';
import { Payment, ServiceRecord, Service, Car, User } from '../types';
import { Icons, CURRENCY } from '../constants';
import BillModal from './BillModal';

interface PaymentSectionProps {
  payments: Payment[];
  setPayments: React.Dispatch<React.SetStateAction<Payment[]>>;
  records: ServiceRecord[];
  services: Service[];
  cars: Car[];
  currentUser: User;
}

const PaymentSection: React.FC<PaymentSectionProps> = ({ payments, setPayments, records, services, cars, currentUser }) => {
  const [selectedRecordId, setSelectedRecordId] = useState('');
  const [selectedPaymentForBill, setSelectedPaymentForBill] = useState<any | null>(null);

  const handlePay = (e: React.FormEvent) => {
    e.preventDefault();
    const record = records.find(r => r.recordNumber === selectedRecordId);
    if (!record) return;

    const service = services.find(s => s.serviceCode === record.serviceCode);
    const amount = service?.servicePrice || 0;

    const newPayment: Payment = {
      paymentNumber: `PAY-${Date.now()}`,
      amountPaid: amount,
      paymentDate: new Date().toISOString().split('T')[0],
      recordNumber: selectedRecordId
    };

    setPayments([...payments, newPayment]);
    setSelectedRecordId('');
  };

  const getBillData = (payment: Payment) => {
    const record = records.find(r => r.recordNumber === payment.recordNumber);
    const car = cars.find(c => c.plateNumber === record?.plateNumber);
    const service = services.find(s => s.serviceCode === record?.serviceCode);
    
    return {
      payment,
      car,
      service,
      issuer: currentUser.username
    };
  };

  // Filter out records that are already paid
  const unpaidRecords = records.filter(r => !payments.some(p => p.recordNumber === r.recordNumber));

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-gray-900">Payments</h2>
        <p className="text-gray-500 mt-2">Track payments and generate customer invoices.</p>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <form onSubmit={handlePay} className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 space-y-1">
            <label className="text-sm font-semibold text-gray-700">Select Unpaid Service Log</label>
            <select
              required
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              value={selectedRecordId}
              onChange={(e) => setSelectedRecordId(e.target.value)}
            >
              <option value="">Select Record</option>
              {unpaidRecords.map(rec => {
                const srv = services.find(s => s.serviceCode === rec.serviceCode);
                return (
                  <option key={rec.recordNumber} value={rec.recordNumber}>
                    {rec.plateNumber} - {srv?.serviceName} ({srv?.servicePrice.toLocaleString()} {CURRENCY})
                  </option>
                );
              })}
            </select>
          </div>
          <div className="flex items-end">
            <button 
              type="submit" 
              disabled={!selectedRecordId}
              className="w-full md:w-auto bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white px-8 py-2 rounded-lg font-bold flex items-center justify-center gap-2 h-[42px]"
            >
              <Icons.Payment /> Process Payment
            </button>
          </div>
        </form>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 text-gray-600 font-semibold text-sm">
            <tr>
              <th className="px-6 py-4">Receipt #</th>
              <th className="px-6 py-4">Car Plate</th>
              <th className="px-6 py-4">Amount</th>
              <th className="px-6 py-4">Date</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {payments.map((pay) => {
              const record = records.find(r => r.recordNumber === pay.recordNumber);
              return (
                <tr key={pay.paymentNumber} className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-mono text-xs">{pay.paymentNumber}</td>
                  <td className="px-6 py-4 font-bold">{record?.plateNumber || 'N/A'}</td>
                  <td className="px-6 py-4 font-semibold text-emerald-700">
                    {pay.amountPaid.toLocaleString()} {CURRENCY}
                  </td>
                  <td className="px-6 py-4">{pay.paymentDate}</td>
                  <td className="px-6 py-4 text-right">
                    <button 
                      onClick={() => setSelectedPaymentForBill(getBillData(pay))}
                      className="px-3 py-1 bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-bold rounded-lg transition-all flex items-center gap-1 ml-auto"
                    >
                      <Icons.Printer /> Invoice
                    </button>
                  </td>
                </tr>
              );
            })}
            {payments.length === 0 && (
              <tr>
                <td colSpan={5} className="px-6 py-10 text-center text-gray-400">
                  No payments recorded.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {selectedPaymentForBill && (
        <BillModal 
          data={selectedPaymentForBill} 
          onClose={() => setSelectedPaymentForBill(null)} 
        />
      )}
    </div>
  );
};

export default PaymentSection;
