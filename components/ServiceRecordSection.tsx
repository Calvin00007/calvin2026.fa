
import React, { useState } from 'react';
import { ServiceRecord, Car, Service } from '../types';
import { Icons } from '../constants';

interface ServiceRecordSectionProps {
  records: ServiceRecord[];
  setRecords: React.Dispatch<React.SetStateAction<ServiceRecord[]>>;
  cars: Car[];
  services: Service[];
}

const ServiceRecordSection: React.FC<ServiceRecordSectionProps> = ({ records, setRecords, cars, services }) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<ServiceRecord>({
    recordNumber: `REC-${Date.now()}`,
    serviceDate: new Date().toISOString().split('T')[0],
    plateNumber: '',
    serviceCode: ''
  });

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.plateNumber || !formData.serviceCode) {
      alert("Please select both a car and a service.");
      return;
    }
    
    if (editingId) {
      setRecords(records.map(r => r.recordNumber === editingId ? { ...formData, recordNumber: editingId } : r));
      setEditingId(null);
    } else {
      setRecords([...records, { ...formData, recordNumber: `REC-${Math.floor(Math.random() * 10000)}` }]);
    }
    
    setFormData({
      recordNumber: `REC-${Date.now()}`,
      serviceDate: new Date().toISOString().split('T')[0],
      plateNumber: '',
      serviceCode: ''
    });
  };

  const handleEdit = (record: ServiceRecord) => {
    setEditingId(record.recordNumber);
    setFormData(record);
  };

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this record?")) {
      setRecords(records.filter(r => r.recordNumber !== id));
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-gray-900">Service Logs</h2>
        <p className="text-gray-500 mt-2">Manage active repair tasks and logs for all vehicles.</p>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <form onSubmit={handleCreate} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="space-y-1">
            <label className="text-sm font-semibold text-gray-700">Car (Plate Number)</label>
            <select
              required
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              value={formData.plateNumber}
              onChange={(e) => setFormData({ ...formData, plateNumber: e.target.value })}
            >
              <option value="">Select Car</option>
              {cars.map(car => (
                <option key={car.plateNumber} value={car.plateNumber}>{car.plateNumber} - {car.model}</option>
              ))}
            </select>
          </div>
          <div className="space-y-1">
            <label className="text-sm font-semibold text-gray-700">Service to be offered</label>
            <select
              required
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              value={formData.serviceCode}
              onChange={(e) => setFormData({ ...formData, serviceCode: e.target.value })}
            >
              <option value="">Select Service</option>
              {services.map(srv => (
                <option key={srv.serviceCode} value={srv.serviceCode}>{srv.serviceName}</option>
              ))}
            </select>
          </div>
          <div className="space-y-1">
            <label className="text-sm font-semibold text-gray-700">Service Date</label>
            <input
              required
              type="date"
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              value={formData.serviceDate}
              onChange={(e) => setFormData({ ...formData, serviceDate: e.target.value })}
            />
          </div>
          <div className="flex items-end">
            <button type="submit" className={`w-full ${editingId ? 'bg-orange-500' : 'bg-emerald-600'} text-white px-6 py-2 rounded-lg font-bold flex items-center justify-center gap-2`}>
              {editingId ? <Icons.Edit /> : <Icons.Plus />}
              {editingId ? 'Update Log' : 'Create Log'}
            </button>
          </div>
        </form>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 text-gray-600 font-semibold text-sm">
            <tr>
              <th className="px-6 py-4"># Record</th>
              <th className="px-6 py-4">Car Plate</th>
              <th className="px-6 py-4">Service</th>
              <th className="px-6 py-4">Date</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {records.map((record) => {
              const car = cars.find(c => c.plateNumber === record.plateNumber);
              const service = services.find(s => s.serviceCode === record.serviceCode);
              return (
                <tr key={record.recordNumber} className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-mono text-xs">{record.recordNumber}</td>
                  <td className="px-6 py-4 font-bold">{record.plateNumber}</td>
                  <td className="px-6 py-4">{service?.serviceName || 'Unknown'}</td>
                  <td className="px-6 py-4">{record.serviceDate}</td>
                  <td className="px-6 py-4 text-right flex justify-end gap-2">
                    <button 
                      onClick={() => handleEdit(record)} 
                      className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                      title="Edit"
                    >
                      <Icons.Edit />
                    </button>
                    <button 
                      onClick={() => handleDelete(record.recordNumber)} 
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      title="Delete"
                    >
                      <Icons.Trash />
                    </button>
                  </td>
                </tr>
              );
            })}
            {records.length === 0 && (
              <tr>
                <td colSpan={5} className="px-6 py-10 text-center text-gray-400">
                  No active service logs.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ServiceRecordSection;
