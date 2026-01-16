
import React, { useState } from 'react';
import { Service } from '../types';
import { CURRENCY, Icons } from '../constants';

interface ServiceSectionProps {
  services: Service[];
  setServices: React.Dispatch<React.SetStateAction<Service[]>>;
}

const ServiceSection: React.FC<ServiceSectionProps> = ({ services, setServices }) => {
  const [formData, setFormData] = useState<Service>({
    serviceCode: '',
    serviceName: '',
    servicePrice: 0
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (services.some(s => s.serviceCode === formData.serviceCode)) {
      alert("Service code already exists!");
      return;
    }
    setServices([...services, formData]);
    setFormData({ serviceCode: '', serviceName: '', servicePrice: 0 });
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-gray-900">Repair Services</h2>
        <p className="text-gray-500 mt-2">Manage standard repair service names and pricing.</p>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-1">
            <label className="text-sm font-semibold text-gray-700">Service Code</label>
            <input
              required
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              placeholder="e.g. SRV-XXX"
              value={formData.serviceCode}
              onChange={(e) => setFormData({ ...formData, serviceCode: e.target.value.toUpperCase() })}
            />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-semibold text-gray-700">Service Name</label>
            <input
              required
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              placeholder="Service name"
              value={formData.serviceName}
              onChange={(e) => setFormData({ ...formData, serviceName: e.target.value })}
            />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-semibold text-gray-700">Price ({CURRENCY})</label>
            <input
              required
              type="number"
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              value={formData.servicePrice}
              onChange={(e) => setFormData({ ...formData, servicePrice: parseFloat(e.target.value) })}
            />
          </div>
          <div className="md:col-span-3">
            <button type="submit" className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-2 rounded-lg font-bold flex items-center gap-2">
              <Icons.Plus /> Add Service
            </button>
          </div>
        </form>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {services.map((srv) => (
          <div key={srv.serviceCode} className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between">
            <div>
              <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full mb-2 inline-block">
                {srv.serviceCode}
              </span>
              <h4 className="font-bold text-gray-900">{srv.serviceName}</h4>
            </div>
            <div className="mt-4 flex items-end justify-between">
              <span className="text-2xl font-black text-emerald-700">
                {srv.servicePrice.toLocaleString()}
              </span>
              <span className="text-xs text-gray-400 font-bold uppercase">{CURRENCY}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ServiceSection;
