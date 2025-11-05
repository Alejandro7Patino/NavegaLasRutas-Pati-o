const products = [
  { id: 1, name: "Vela de lavanda", category: "velas", price: 2500, description: "Relajante y natural, hecha con cera de soja." },
  { id: 2, name: "Difusor de vainilla", category: "difusores", price: 3200, description: "Aroma dulce y cálido, ideal para ambientes acogedores." },
  { id: 3, name: "Incienso de sándalo", category: "incienso", price: 1200, description: "Palo de incienso natural con fragancia amaderada." },
  { id: 4, name: "Vela de jazmín", category: "velas", price: 2800, description: "Fragancia floral y fresca, duración 40 horas." },
  { id: 5, name: "Difusor cítrico", category: "difusores", price: 3100, description: "Notas de limón y bergamota, refrescante." }
];

export const getProducts = () =>
  new Promise((resolve) => setTimeout(() => resolve(products.slice()), 900));

export const getProductsByCategory = (categoryId) =>
  new Promise((resolve) => setTimeout(() => resolve(products.filter(p => p.category === categoryId)), 900));

export const getProductById = (id) =>
  new Promise((resolve) => setTimeout(() => resolve(products.find(p => p.id === Number(id)) || null), 900));
