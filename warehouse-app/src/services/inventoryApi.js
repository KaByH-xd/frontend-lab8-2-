// Ключ для збереження бази даних у пам'яті браузера
const STORAGE_KEY = 'mock_inventory_db';

// Початкові дані (заглушка), щоб галерея не була порожньою відразу
const initialData = [
    {
        id: 1,
        inventory_name: "Тестовий item",
        description: "Опис для перевірки відображення інвентарю",
        photo: "https://placehold.co/600x400/png?text=Laptop"
    }
];

// Функції для роботи з "базою даних" у браузері
const getDb = () => {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : initialData;
};

const saveDb = (data) => localStorage.setItem(STORAGE_KEY, JSON.stringify(data));

// Імітація затримки мережі (щоб ми бачили красиві екрани завантаження)
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// ==========================================
// МЕТОДИ ЧИТАННЯ (Для Лаб 8 та Лаб 7)
// ==========================================

export const fetchInventory = async () => {
    await delay(400); // штучна затримка 400мс
    return getDb();
};

export const fetchInventoryById = async (id) => {
    await delay(200);
    const item = getDb().find(i => i.id === parseInt(id));
    if (!item) throw new Error("Елемент не знайдено");
    return item;
};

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
    
    // Генеруємо новий унікальний ID
    const newId = db.length > 0 ? Math.max(...db.map(i => i.id)) + 1 : 1;

    // Дістаємо дані з форми
    const name = formData.get('inventory_name');
    const description = formData.get('description');
    const file = formData.get('photo');

    let photoBase64 = "https://placehold.co/600x400/png?text=No+Image";
    
    // Якщо користувач завантажив файл, перетворюємо його в текст (Base64)
    if (file && file.size > 0) {
        photoBase64 = await new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onloadend = () => resolve(reader.result);
            reader.onerror = reject;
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