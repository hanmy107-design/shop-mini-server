export const products = [
  { id: 1, name: "Hộp Quà Sinh Nhật Pastel", price: 320000, category: "Hộp quà", stock: 15 },
  { id: 2, name: "Set Hộp Quà Kỷ Niệm Vintage", price: 450000, category: "Hộp quà", stock: 8 },
  { id: 3, name: "Đèn Ngủ Ánh Sáng Ấm", price: 360000, category: "Decor", stock: 10 },
  { id: 4, name: "Gương Soi Mini Để Bàn", price: 165000, category: "Decor", stock: 14 },
  { id: 5, name: "Đèn LED Kẹp Bàn Chống Cận", price: 240000, category: "Đồ công nghệ", stock: 12 },
  { id: 6, name: "Quạt Mini Tích Điện Cầm Tay", price: 155000, category: "Đồ công nghệ", stock: 0 },
];

let nextId = products.length + 1;
export const generateId = () => nextId++;