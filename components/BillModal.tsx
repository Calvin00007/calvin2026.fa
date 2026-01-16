//calvin
import React from 'react';
import { Payment, Car, Service } from '../types';
import { CURRENCY } from '../constants';

interface BillModalProps {
  data: {
    payment: Payment;
    car?: Car;
    service?: Service;
    issuer: string;
  };
  onClose: () => void;
}

const BillModal: React.FC<BillModalProps> = ({ data, onClose }) => {
  const { payment, car, service, issuer } = data;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden flex flex-col">
        <div className="p-4 border-b flex justify-between items-center no-print">
          <h3 className="font-bold text-gray-800">Invoice Review</h3>
          <div className="flex gap-2">
            <button onClick={() => window.print()} className="bg-emerald-600 text-white px-4 py-1.5 rounded-lg text-sm font-bold flex items-center gap-1">
               Print Bill
            </button>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600 p-1">
              ✕
            </button>
          </div>
        </div>

        <div id="printable-bill" className="p-8 space-y-8 bg-white text-gray-900">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-2xl font-black text-emerald-800">SmartPark Garage</h1>
              <p className="text-xs text-gray-500 uppercase tracking-widest font-bold">Rubavu District, Rwanda</p>
              <p className="text-xs text-gray-400">Official Car Repair Invoice</p>
            </div>
            <div className="text-right">
              <p className="text-[10px] text-gray-400 uppercase font-bold">Receipt #</p>
              <p className="font-mono text-sm font-bold">{payment.paymentNumber}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 border-y py-6">
            <div>
              <p className="text-[10px] text-gray-400 uppercase font-bold mb-2">Vehicle Details</p>
              <p className="text-sm"><strong>Plate:</strong> {car?.plateNumber}</p>
              <p className="text-sm"><strong>Model:</strong> {car?.model}</p>
              <p className="text-sm"><strong>Owner Tel:</strong> {car?.driverPhone}</p>
            </div>
            <div className="text-right">
              <p className="text-[10px] text-gray-400 uppercase font-bold mb-2">Service Details</p>
              <p className="text-sm"><strong>Date:</strong> {payment.paymentDate}</p>
              <p className="text-sm"><strong>Type:</strong> Repair Service</p>
              <p className="text-sm"><strong>Mechanic:</strong> {car?.mechanicName}</p>
            </div>
          </div>

          <table className="w-full text-sm">
            <thead className="border-b-2 border-gray-100">
              <tr>
                <th className="py-3 text-left">Description</th>
                <th className="py-3 text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              <tr>
                <td className="py-4">
                  <p className="font-bold">{service?.serviceName}</p>
                  <p className="text-xs text-gray-400">Professional labor and replacement parts</p>
                </td>
                <td className="py-4 text-right font-bold text-gray-900">
                  {payment.amountPaid.toLocaleString()} {CURRENCY}
                </td>
              </tr>
            </tbody>
            <tfoot className="border-t-2 border-gray-100">
              <tr>
                <td className="py-4 font-black text-lg">Total Paid</td>
                <td className="py-4 text-right font-black text-emerald-700 text-xl">
                  {payment.amountPaid.toLocaleString()} {CURRENCY}
                </td>
              </tr>
            </tfoot>
          </table>

          <div className="pt-8 flex justify-between items-end border-t border-dashed">
            <div className="space-y-1">
              <p className="text-[10px] text-gray-400 uppercase font-bold">Issued By</p>
              <p className="text-sm font-bold italic">{issuer}</p>
              <p className="text-[10px] text-gray-400">Authorized Signature</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-gray-400 italic">Thank you for choosing SmartPark!</p>
              <p className="text-[10px] font-bold text-emerald-800">Visit us at Rubavu, Western Province</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BillModal;
