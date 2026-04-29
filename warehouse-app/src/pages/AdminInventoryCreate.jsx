import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createInventory } from '../services/inventoryApi';

const AdminInventoryCreate = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        
        const formData = new FormData(e.target); // Автоматично збирає всі поля з атрибутом name
        
        try {
            await createInventory(formData);
            navigate('/admin'); // Повертаємось до таблиці
        } catch (error) {
            alert('Помилка створення');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-2xl mx-auto px-4 py-8">
            <h1 className="text-2xl font-bold mb-6">Додати інвентар</h1>
            <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700">Назва *</label>
                    <input name="inventory_name" type="text" required className="mt-1 block w-full border border-gray-300 rounded-md p-2" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Опис</label>
                    <textarea name="description" rows="3" className="mt-1 block w-full border border-gray-300 rounded-md p-2" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Фотографії (файл) *</label>
                    <input name="photo" type="file" accept="image/*" required className="mt-1 block w-full" />
                </div>
                <div className="flex justify-end pt-4">
                    <button type="button" onClick={() => navigate('/admin')} className="mr-4 px-4 py-2 text-gray-600">Скасувати</button>
                    <button type="submit" disabled={loading} className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700">
                        {loading ? 'Збереження...' : 'Зберегти'}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default AdminInventoryCreate;