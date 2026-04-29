// Ключ для збереження бази даних у пам'яті браузера
const STORAGE_KEY = 'mock_inventory_db';

// Початкові дані (заглушка)
const initialData = [
    {
        id: 1,
        inventory_name: "Тестовий item",
        description: "Опис для перевірки відображення інвентарю",
        photo: "https://placehold.co/600x400/png?text=Laptop"
    }
];

const getDb = () => {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : initialData;
};

const saveDb = (data) => localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// ==========================================
// МЕТОДИ ЧИТАННЯ (Для Лаб 8 та Лаб 7)
// ==========================================

export const fetchInventory = async () => {
    await delay(400); 
    return getDb();
};

export const fetchInventoryById = async (id) => {
    await delay(200);
    const item = getDb().find(i => i.id === parseInt(id));
    if (!item) throw new Error("Елемент не знайдено");
    return item;
};

// ОСЬ ФУНКЦІЯ, ЯКОЇ НЕ ВИСТАЧАЛО:
export const getPhotoUrl = (id) => {
    const item = getDb().find(i => i.id === parseInt(id));
    return item ? item.photo : "https://placehold.co/600x400/png?text=Error";
};

// ==========================================
// МЕТОДИ КЕРУВАННЯ (Для Лаб 7 - Адмінка)
// ==========================================

export const deleteInventory = async (id) => {
    await delay(300);
    let db = getDb();
    db = db.filter(item => item.id !== parseInt(id));
    saveDb(db);
    return true;
};

export const createInventory = async (formData) => {
    await delay(600);
    const db = getDb();
    
    const newId = db.length > 0 ? Math.max(...db.map(i => i.id)) + 1 : 1;
    const name = formData.get('inventory_name');
    const description = formData.get('description');
    const file = formData.get('photo');

    let photoBase64 = "https://placehold.co/600x400/png?text=No+Image";
    
    if (file && file.size > 0) {
        photoBase64 = await new Promise((resolve) => {
            const reader = new FileReader();
            reader.onloadend = () => resolve(reader.result);
            reader.readAsDataURL(file);
        });
    }

    const newItem = {
        id: newId,
        inventory_name: name,
        description: description,
        photo: photoBase64
    };

    db.push(newItem);
    saveDb(db);
    return newItem;
};

// РЕДАГУВАННЯ 1: Текстові дані
export const updateInventoryText = async (id, data) => {
    await delay(400);
    let db = getDb();
    const index = db.findIndex(item => item.id === parseInt(id));
    if (index === -1) throw new Error("Товар не знайдено");
    
    db[index] = { ...db[index], ...data };
    saveDb(db);
    return db[index];
};

// РЕДАГУВАННЯ 2: Оновлення фото
export const updateInventoryPhoto = async (id, file) => {
    await delay(600);
    let db = getDb();
    const index = db.findIndex(item => item.id === parseInt(id));
    
    const photoBase64 = await new Promise((resolve) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve(reader.result);
        reader.readAsDataURL(file);
    });

    db[index].photo = photoBase64;
    saveDb(db);
    return db[index];
};