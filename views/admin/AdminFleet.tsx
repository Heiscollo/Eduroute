import React, { useState } from 'react';
import { Card, CardContent } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { useData } from '../../context/DataContext';
import { Modal } from '../../components/ui/Modal';
import { Bus, Plus, Trash2, Edit2, CheckCircle, AlertOctagon, MoreHorizontal, Hash, Users } from 'lucide-react';
import { Bus as BusType } from '../../types';

export const AdminFleet: React.FC = () => {
  const { buses, addBus, deleteBus, updateBusStatus } = useData();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newBusPlate, setNewBusPlate] = useState('');
  const [newBusCapacity, setNewBusCapacity] = useState('40');

  const handleAddBus = (e: React.FormEvent) => {
    e.preventDefault();
    const newBus: BusType = {
      id: `b-${Date.now()}`,
      plateNumber: newBusPlate,
      driverId: null,
      routeId: null,
      capacity: parseInt(newBusCapacity),
      status: 'IDLE',
      currentLat: -1.2921, // Default Nairobi
      currentLng: 36.8219
    };
    addBus(newBus);
    setNewBusPlate('');
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-between items-center">
        <div>
           <h1 className="text-2xl font-bold text-slate-900">Fleet Management</h1>
           <p className="text-slate-500">Manage vehicle inventory and status.</p>
        </div>
        <Button onClick={() => setIsModalOpen(true)}>
            <Plus className="mr-2 h-4 w-4" /> Add Vehicle
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {buses.map(bus => (
           <Card key={bus.id} className="group border-slate-200">
             <CardContent className="p-6">
                <div className="flex justify-between items-start mb-4">
                    <div className="bg-yellow-100 p-3 rounded-xl group-hover:bg-yellow-500 group-hover:text-white transition-colors duration-300 shadow-sm">
                        <Bus className="h-6 w-6 text-yellow-700 group-hover:text-white" />
                    </div>
                    <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                            <Edit2 size={16} />
                        </button>
                        <button 
                            onClick={() => deleteBus(bus.id)}
                            className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        >
                            <Trash2 size={16} />
                        </button>
                    </div>
                </div>
                
                <h3 className="text-xl font-bold text-slate-900 mb-1">{bus.plateNumber}</h3>
                <p className="text-sm text-slate-500 mb-4">Capacity: {bus.capacity} Students</p>
                
                <div className="flex flex-col gap-2">
                    <div className="flex justify-between text-sm">
                        <span className="text-slate-500">Status</span>
                        <span className={`font-medium ${
                            bus.status === 'ACTIVE' ? 'text-green-600' : 
                            bus.status === 'MAINTENANCE' ? 'text-red-600' : 'text-slate-600'
                        }`}>{bus.status}</span>
                    </div>
                    
                    {/* Interactive Status Toggles */}
                    <div className="grid grid-cols-3 gap-2 mt-2 pt-4 border-t border-slate-100">
                        <button 
                            onClick={() => updateBusStatus(bus.id, 'ACTIVE')}
                            className={`flex justify-center p-2 rounded-lg transition-all duration-200 ${bus.status === 'ACTIVE' ? 'bg-green-100 text-green-700 shadow-inner' : 'hover:bg-slate-50 text-slate-400'}`}
                            title="Set Active"
                        >
                            <CheckCircle size={18} />
                        </button>
                        <button 
                            onClick={() => updateBusStatus(bus.id, 'IDLE')}
                            className={`flex justify-center p-2 rounded-lg transition-all duration-200 ${bus.status === 'IDLE' ? 'bg-slate-100 text-slate-700 shadow-inner' : 'hover:bg-slate-50 text-slate-400'}`}
                            title="Set Idle"
                        >
                            <MoreHorizontal size={18} />
                        </button>
                        <button 
                             onClick={() => updateBusStatus(bus.id, 'MAINTENANCE')}
                             className={`flex justify-center p-2 rounded-lg transition-all duration-200 ${bus.status === 'MAINTENANCE' ? 'bg-red-100 text-red-700 shadow-inner' : 'hover:bg-slate-50 text-slate-400'}`}
                             title="Set Maintenance"
                        >
                            <AlertOctagon size={18} />
                        </button>
                    </div>
                </div>
             </CardContent>
           </Card>
        ))}
        
        {/* Add Button Card */}
        <button 
            onClick={() => setIsModalOpen(true)}
            className="flex flex-col items-center justify-center h-full min-h-[250px] border-2 border-dashed border-slate-300 rounded-2xl hover:border-yellow-500 hover:bg-yellow-50 transition-all text-slate-400 hover:text-yellow-600 group hover:shadow-lg"
        >
            <div className="bg-slate-100 p-4 rounded-full mb-3 group-hover:bg-white group-hover:text-yellow-500 transition-colors">
                <Plus size={32} />
            </div>
            <span className="font-semibold">Add New Bus</span>
        </button>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Add New Vehicle">
        <form onSubmit={handleAddBus} className="space-y-4">
            <Input 
                label="Plate Number" 
                placeholder="e.g., KCA 123B" 
                required
                value={newBusPlate}
                onChange={(e) => setNewBusPlate(e.target.value)}
                icon={Hash}
            />
            <Input 
                label="Capacity" 
                type="number"
                required
                value={newBusCapacity}
                onChange={(e) => setNewBusCapacity(e.target.value)}
                icon={Users}
            />
            <div className="flex justify-end pt-4">
                <Button type="submit" className="w-full">Register Vehicle</Button>
            </div>
        </form>
      </Modal>
    </div>
  );
};
