import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { FavoritesProvider } from './store/FavoritesContext';

import Gallery from './pages/Gallery';
import AdminInventory from './pages/AdminInventory';
import AdminInventoryCreate from './pages/AdminInventoryCreate';
import AdminInventoryDetails from './pages/AdminInventoryDetails';
import AdminInventoryEdit from './pages/AdminInventoryEdit';
const App = () => {
    return (
        <FavoritesProvider>
            <BrowserRouter>
                <div className="min-h-screen bg-gray-50 text-gray-900">
                    {/* Навігаційна панель */}
                    <nav className="bg-white border-b border-gray-200 sticky top-0 z-40">
                        <div className="max-w-7xl mx-auto px-4 flex justify-between h-16 items-center">
                            <div className="font-bold text-xl text-indigo-600">Система Складу</div>
                            <div className="flex space-x-6">
                                <Link to="/" className="hover:text-indigo-600">Галерея</Link>
                                <Link to="/favorites" className="hover:text-indigo-600">Улюблені</Link>
                                <Link to="/admin" className="text-red-600 hover:text-red-800 font-medium">Адмін-панель</Link>
                            </div>
                        </div>
                    </nav>

                    {/* Маршрутизація */}
                    <Routes>
                        {/* Лабораторна 8 */}
                        <Route path="/" element={<Gallery />} />
                        <Route path="/favorites" element={<Gallery onlyFavorites={true} />} />
                        <Route path="/admin" element={<AdminInventory />} />
                        <Route path="/admin/create" element={<AdminInventoryCreate />} />
                        <Route path="/admin/details/:id" element={<AdminInventoryDetails />} />
                        <Route path="/admin/edit/:id" element={<AdminInventoryEdit />} />
                        {/* Лабораторна 7 */}
                        <Route path="/admin" element={<AdminInventory />} />
                        <Route path="/admin/create" element={<AdminInventoryCreate />} />
                    </Routes>
                </div>
            </BrowserRouter>
        </FavoritesProvider>
    );
};

export default App;