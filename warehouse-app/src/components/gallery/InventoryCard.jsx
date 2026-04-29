import React from 'react';
import { getPhotoUrl } from '../../services/inventoryApi';
import { useFavorites } from '../../store/FavoritesContext';

const InventoryCard = ({ item, onClick }) => {
    const { isFavorite, toggleFavorite } = useFavorites();
    const isFav = isFavorite(item.id);

    return (
        <div 
            className="group relative bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer overflow-hidden border border-gray-100"
            onClick={() => onClick(item)}
        >
            <div className="w-full h-56 bg-gray-100 overflow-hidden">
                <img 
                    src={getPhotoUrl(item.id)} 
                    alt={item.inventory_name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
            </div>
            <div className="p-4">
                <h3 className="text-lg font-semibold text-gray-800 truncate pr-8">{item.inventory_name}</h3>
            </div>
            
            <button 
                onClick={(e) => { e.stopPropagation(); toggleFavorite(item); }}
                className="absolute top-3 right-3 p-2 bg-white/90 backdrop-blur rounded-full shadow hover:scale-110 transition-transform"
            >
                <span className={`text-xl ${isFav ? 'text-red-500' : 'text-gray-400'}`}>
                    {isFav ? '♥' : '♡'}
                </span>
            </button>
        </div>
    );
};

export default InventoryCard;