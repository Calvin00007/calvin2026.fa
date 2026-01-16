
import React, { useState, useEffect } from 'react';
import { User, Car, Service, ServiceRecord, Payment } from './types';
import { INITIAL_SERVICES, Icons } from './constants';
import LoginForm from './components/LoginForm';
import Sidebar from './components/Sidebar';
import CarSection from './components/CarSection';
import ServiceSection from './components/ServiceSection';
import ServiceRecordSection from './components/ServiceRecordSection';
import PaymentSection from './components/PaymentSection';
import ReportSection from './components/ReportSection';
import Dashboard from './components/Dashboard';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState('dashboard');
  
  // Simulated database states
  const [cars, setCars] = useState<Car[]>([]);
  const [services, setServices] = useState<Service[]>(INITIAL_SERVICES);
  const [records, setRecords] = useState<ServiceRecord[]>([]);
  const [payments, setPayments] = useState<Payment[]>([]);

  // Local storage persistence simulation
  useEffect(() => {
    const savedUser = localStorage.getItem('crpms_user');
    if (savedUser) setCurrentUser(JSON.parse(savedUser));

    const savedCars = localStorage.getItem('crpms_cars');
    if (savedCars) setCars(JSON.parse(savedCars));

    const savedServices = localStorage.getItem('crpms_services');
    if (savedServices) setServices(JSON.parse(savedServices));

    const savedRecords = localStorage.getItem('crpms_records');
    if (savedRecords) setRecords(JSON.parse(savedRecords));

    const savedPayments = localStorage.getItem('crpms_payments');
    if (savedPayments) setPayments(JSON.parse(savedPayments));
  }, []);

  useEffect(() => {
    localStorage.setItem('crpms_cars', JSON.stringify(cars));
    localStorage.setItem('crpms_services', JSON.stringify(services));
    localStorage.setItem('crpms_records', JSON.stringify(records));
    localStorage.setItem('crpms_payments', JSON.stringify(payments));
  }, [cars, services, records, payments]);

  const handleLogin = (user: User) => {
    setCurrentUser(user);
    localStorage.setItem('crpms_user', JSON.stringify(user));
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('crpms_user');
  };

  if (!currentUser) {
    return <LoginForm onLogin={handleLogin} />;
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard cars={cars} records={records} payments={payments} />;
      case 'car':
        return <CarSection cars={cars} setCars={setCars} />;
      case 'services':
        return <ServiceSection services={services} setServices={setServices} />;
      case 'record':
        return (
          <ServiceRecordSection 
            records={records} 
            setRecords={setRecords} 
            cars={cars} 
            services={services} 
          />
        );
      case 'payment':
        return (
          <PaymentSection 
            payments={payments} 
            setPayments={setPayments} 
            records={records} 
            services={services}
            cars={cars}
            currentUser={currentUser}
          />
        );
      case 'reports':
        return (
          <ReportSection 
            payments={payments} 
            records={records} 
            cars={cars} 
            services={services} 
          />
        );
      default:
        return <Dashboard cars={cars} records={records} payments={payments} />;
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-50 overflow-hidden">
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        onLogout={handleLogout} 
        username={currentUser.username}
      />
      <main className="flex-1 overflow-y-auto p-4 md:p-8">
        <div className="max-w-6xl mx-auto">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default App;
