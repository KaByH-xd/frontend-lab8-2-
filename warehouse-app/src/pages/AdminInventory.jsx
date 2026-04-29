import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { fetchInventory, deleteInventory, getPhotoUrl } from '../services/inventoryApi';

const AdminInventory = () => {
    const [items, setItems] = useState([]);

    const loadData = () => fetchInventory().then(setItems);
    useEffect(() => { loadData(); }, []);

    const handleDelete = async (id) => {
        if (window.confirm('Ви дійсно хочете видалити цей інвентар?')) {
            await deleteInventory(id);
            loadData(); // Оновлюємо список після видалення
        }
    };

    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold">Управління інвентарем</h1>
                <Link to="/admin/create" className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700">
                    + Додати позицію
                </Link>
            </div>

            <div className="bg-white rounded-xl shadow overflow-hidden">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Фото</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Назва</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Опис</th>
                            <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Дії</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                        {items.map(item => (
                            <tr key={item.id}>
                                <td className="px-6 py-4 w-24">
                                    <img src={getPhotoUrl(item.id)} alt="" className="h-12 w-12 object-cover rounded" />
                                </td>
                                <td className="px-6 py-4 font-medium">{item.inventory_name}</td>
                                <td className="px-6 py-4 text-sm text-gray-500 truncate max-w-xs">{item.description}</td>
                                <td className="px-6 py-4 text-right text-sm font-medium space-x-3">
                                 <Link to={`/admin/details/${item.id}`} className="text-indigo-600 hover:text-indigo-900">Переглянути</Link>
                                 <Link to={`/admin/edit/${item.id}`} className="text-green-600 hover:text-green-900">Редагувати</Link>
                                 <button onClick={() => handleDelete(item.id)} className="text-red-600 hover:text-red-900">Видалити</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AdminInventory;