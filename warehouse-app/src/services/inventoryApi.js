import axios from 'axios';

// Важливо: переконайся, що твій бекенд запущений на порту 3000
const API_URL = 'http://localhost:3000/api';

// --- Спільне / Лаб 8 (Читання) ---
export const fetchInventory = async () => (await axios.get(`${API_URL}/inventory`)).data;
export const fetchInventoryById = async (id) => (await axios.get(`${API_URL}/inventory/${id}`)).data;
export const getPhotoUrl = (id) => `${API_URL}/inventory/${id}/photo`;

// --- Лаб 7 (Адмінка - CRUD) ---
export const createInventory = async (formData) => {
    // POST /register з multipart/form-data
    return await axios.post(`${API_URL}/register`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
    });
};

export const deleteInventory = async (id) => {
    return await axios.delete(`${API_URL}/inventory/${id}`);
};

export const updateTextData = async (id, data) => {
    // PUT JSON
    return await axios.put(`${API_URL}/inventory/${id}`, data);
};

export const updatePhoto = async (id, file) => {
    const formData = new FormData();
    formData.append('photo', file);
    return await axios.put(`${API_URL}/inventory/${id}/photo`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
    });
};