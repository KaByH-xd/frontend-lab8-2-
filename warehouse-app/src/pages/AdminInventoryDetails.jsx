import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchInventoryById } from '../services/inventoryApi';

const AdminInventoryDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [item, setItem] = useState(null);

    useEffect(() => {
        fetchInventoryById(id).then(setItem).catch(() => navigate('/admin'));
    }, [id]);

    if (!item) return <div className="p-10 text-center">Завантаження...</div>;

    return (
        <div className="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-lg mt-10">
            <button onClick={() => navigate('/admin')} className="mb-4 text-indigo-600 hover:underline">← Назад до списку</button>
            <div className="flex flex-col md:flex-row gap-8">
                <img src={item.photo} alt={item.inventory_name} className="md:w-1/2 rounded-lg shadow" />
                <div>
                    <h1 className="text-3xl font-bold mb-4">{item.inventory_name}</h1>
                    <p className="text-gray-600 text-lg">{item.description || "Опис відсутній"}</p>
                    <div className="mt-6 text-sm text-gray-400">ID товару: {item.id}</div>
                </div>
            </div>
        </div>
    );
};

export default AdminInventoryDetails;