// จำลอง window.storage API (ที่ใช้ตอนอยู่ใน Claude artifact) ด้วย localStorage
// ทำให้ App.jsx ใช้โค้ดชุดเดียวกันได้เลยโดยไม่ต้องแก้อะไร
// หมายเหตุ: เก็บข้อมูลเฉพาะในเบราว์เซอร์เครื่องนี้เท่านั้น ไม่ sync ข้ามเครื่อง/ผู้ใช้
const storage = {
  async get(key) {
    const v = localStorage.getItem(key);
    if (v === null) throw new Error("key not found: " + key);
    return { key, value: v, shared: false };
  },
  async set(key, value) {
    localStorage.setItem(key, value);
    return { key, value, shared: false };
  },
  async delete(key) {
    localStorage.removeItem(key);
    return { key, deleted: true, shared: false };
  },
  async list(prefix) {
    const keys = Object.keys(localStorage).filter((k) => !prefix || k.startsWith(prefix));
    return { keys, prefix, shared: false };
  },
};

if (typeof window !== "undefined" && !window.storage) {
  window.storage = storage;
}

export default storage;
