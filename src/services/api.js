import axios from 'axios';

const api = axios.create({
  baseURL: 'https://dummyjson.com',
  timeout: 10000,
});

const mapProduct = (p) => ({
  id: p.id,
  title: p.title,
  price: p.price,
  description: p.description,
  category: p.category,
  image: p.thumbnail, 
  images: p.images,
  rating: { rate: p.rating, count: p.reviews?.length || p.stock || 15 },
});

export const getProducts = async () => {
  // fetching more products to have a good catalog
  const response = await api.get('/products?limit=100');
  return response.data.products.map(mapProduct);
};

export const getProductById = async (id) => {
  const response = await api.get(`/products/${id}`);
  return mapProduct(response.data);
};

export const getCategories = async () => {
  const response = await api.get('/products/categories');
  // Dummyjson categories returned as array of objects {slug, name, url} in modern API version
  // Must return the slug to natively match product.category
  return response.data.map(cat => typeof cat === 'string' ? cat : cat.slug);
};

export default api;
