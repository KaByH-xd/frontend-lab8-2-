import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchInventoryById, updateInventoryText, updateInventoryPhoto } from '../services/inventoryApi';

const AdminInventoryEdit = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        fetchInventoryById(id).then(data => {
            setName(data.inventory_name);
            setDescription(data.description);
        });
    }, [id]);

    const handleTextUpdate = async (e) => {
        e.preventDefault();
        setLoading(true);
        await updateInventoryText(id, { inventory_name: name, description });
        setLoading(false);
        alert("Дані оновлено!");
    };

    const handlePhotoUpdate = async (e) => {
        const file = e.target.files[0];
        if (!file) return;
        setLoading(true);
        await updateInventoryPhoto(id, file);
        setLoading(false);
        alert("Фото оновлено!");
    };

    return (
        <div className="max-w-2xl mx-auto p-6 bg-white rounded-xl shadow mt-10 space-y-8">
            <h1 className="text-2xl font-bold">Редагування товару #{id}</h1>
            
            {/* Секція 1: Текст [cite: 87] */}
            <form onSubmit={handleTextUpdate} className="space-y-4 border-b pb-6">
                <h3 className="font-semibold text-gray-700">Текстові дані</h3>
                <input type="text" value={name} onChange={e => setName(e.target.value)} className="w-full border p-2 rounded" />
                <textarea value={description} onChange={e => setDescription(e.target.value)} className="w-full border p-2 rounded" rows="3" />
                <button type="submit" className="bg-indigo-600 text-white px-4 py-2 rounded">Зберегти текст</button>
            </form>

            {/* Секція 2: Фото [cite: 94] */}
            <div className="space-y-4">
                <h3 className="font-semibold text-gray-700">Оновити зображення</h3>
                <input type="file" onChange={handlePhotoUpdate} className="block w-full text-sm text-gray-500" />
            </div>

            <button onClick={() => navigate('/admin')} className="w-full text-gray-500 pt-4">Скасувати та повернутися</button>
        </div>
    );
};

export default AdminInventoryEdit;