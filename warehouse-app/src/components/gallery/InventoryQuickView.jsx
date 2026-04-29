import React from 'react';
import { getPhotoUrl } from '../../services/inventoryApi';

const InventoryQuickView = ({ item, isOpen, onClose }) => {
    if (!isOpen || !item) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" onClick={onClose}>
            <div className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full flex flex-col md:flex-row overflow-hidden" onClick={e => e.stopPropagation()}>
                <div className="md:w-1/2 h-64 md:h-auto">
                    <img src={getPhotoUrl(item.id)} alt={item.inventory_name} className="w-full h-full object-cover" />
                </div>
                <div className="p-6 md:w-1/2 relative flex flex-col">
                    <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-black text-xl">✕</button>
                    <h2 className="text-2xl font-bold mb-4">{item.inventory_name}</h2>
                    <p className="text-gray-600 flex-grow">{item.description}</p>
                </div>
            </div>
        </div>
    );
};

export default InventoryQuickView;