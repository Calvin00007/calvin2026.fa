
import React, { useState } from 'react';
import { Car } from '../types';
import { Icons } from '../constants';

interface CarSectionProps {
  cars: Car[];
  setCars: React.Dispatch<React.SetStateAction<Car[]>>;
}

const CarSection: React.FC<CarSectionProps> = ({ cars, setCars }) => {
  const [formData, setFormData] = useState<Car>({
    plateNumber: '',
    type: 'Sedan',
    model: '',
    manufacturingYear: new Date().getFullYear(),
    driverPhone: '',
    mechanicName: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (cars.some(c => c.plateNumber === formData.plateNumber)) {
      alert("Car with this plate number already exists!");
      return;
    }
    setCars([...cars, formData]);
    setFormData({
      plateNumber: '',
      type: 'Sedan',
      model: '',
      manufacturingYear: new Date().getFullYear(),
      driverPhone: '',
      mechanicName: ''
    });
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-gray-900">Car Registration</h2>
        <p className="text-gray-500 mt-2">Add new vehicles arriving at the SmartPark garage.</p>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="space-y-1">
            <label className="text-sm font-semibold text-gray-700">Plate Number</label>
            <input
              required
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              placeholder="e.g. RAE 123A"
              value={formData.plateNumber}
              onChange={(e) => setFormData({ ...formData, plateNumber: e.target.value.toUpperCase() })}
            />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-semibold text-gray-700">Type</label>
            <select
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              value={formData.type}
              onChange={(e) => setFormData({ ...formData, type: e.target.value })}
            >
              <option>Sedan</option>
              <option>SUV</option>
              <option>Truck</option>
              <option>Van</option>
              <option>Motorcycle</option>
            </select>
          </div>
          <div className="space-y-1">
            <label className="text-sm font-semibold text-gray-700">Model</label>
            <input
              required
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              placeholder="e.g. Toyota RAV4"
              value={formData.model}
              onChange={(e) => setFormData({ ...formData, model: e.target.value })}
            />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-semibold text-gray-700">Mfg Year</label>
            <input
              required
              type="number"
              min="1980"
              max={new Date().getFullYear()}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              value={formData.manufacturingYear}
              onChange={(e) => setFormData({ ...formData, manufacturingYear: parseInt(e.target.value) })}
            />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-semibold text-gray-700">Driver Phone</label>
            <input
              required
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              placeholder="+250 78x xxx xxx"
              value={formData.driverPhone}
              onChange={(e) => setFormData({ ...formData, driverPhone: e.target.value })}
            />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-semibold text-gray-700">Chief Mechanic</label>
            <input
              required
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              placeholder="Mechanic name"
              value={formData.mechanicName}
              onChange={(e) => setFormData({ ...formData, mechanicName: e.target.value })}
            />
          </div>
          <div className="md:col-span-2 lg:col-span-3">
            <button type="submit" className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-2 rounded-lg font-bold flex items-center gap-2 transition-colors">
              <Icons.Plus /> Register Car
            </button>
          </div>
        </form>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 text-gray-600 font-semibold text-sm">
            <tr>
              <th className="px-6 py-4">Plate Number</th>
              <th className="px-6 py-4">Type/Model</th>
              <th className="px-6 py-4">Year</th>
              <th className="px-6 py-4">Driver Phone</th>
              <th className="px-6 py-4">Mechanic</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {cars.map((car) => (
              <tr key={car.plateNumber} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 font-bold text-emerald-800">{car.plateNumber}</td>
                <td className="px-6 py-4">
                  <div className="flex flex-col">
                    <span className="font-medium text-gray-900">{car.model}</span>
                    <span className="text-xs text-gray-400">{car.type}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-gray-600">{car.manufacturingYear}</td>
                <td className="px-6 py-4 text-gray-600">{car.driverPhone}</td>
                <td className="px-6 py-4 text-gray-600">{car.mechanicName}</td>
              </tr>
            ))}
            {cars.length === 0 && (
              <tr>
                <td colSpan={5} className="px-6 py-10 text-center text-gray-400">
                  No cars in registry.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CarSection;
