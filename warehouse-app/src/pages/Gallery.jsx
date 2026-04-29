import React, { useState, useEffect } from 'react';
import { fetchInventory } from '../services/inventoryApi';
import InventoryCard from '../components/gallery/InventoryCard';
import InventoryQuickView from '../components/gallery/InventoryQuickView';
import { useFavorites } from '../store/FavoritesContext';

const Gallery = ({ onlyFavorites = false }) => {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedItem, setSelectedItem] = useState(null);
    const { favorites } = useFavorites();

    useEffect(() => {
        if (onlyFavorites) {
            setItems(favorites);
            setLoading(false);
            return;
        }
        fetchInventory().then(data => {
            setItems(data);
            setLoading(false);
        });
    }, [onlyFavorites, favorites]);

    if (loading) return <div className="p-10 text-center text-xl">Завантаження...</div>;

    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold mb-8">{onlyFavorites ? 'Улюблені' : 'Галерея Інвентарю'}</h1>
            
            {items.length === 0 ? (
                <div className="text-center p-12 bg-gray-50 rounded-xl text-gray-500">Пусто</div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {items.map(item => (
                        <InventoryCard key={item.id} item={item} onClick={setSelectedItem} />
                    ))}
                </div>
            )}
            
            <InventoryQuickView item={selectedItem} isOpen={!!selectedItem} onClose={() => setSelectedItem(null)} />
        </div>
    );
};

export default Gallery;