import axios from 'axios';
import type { BookFormData } from '../types/book';

const API_URL = 'http://localhost:3000/api';

/** Yeni kitap oluştururken gönderilen alan kümesi */
type BookInput = Omit<BookFormData, 'price'> & { price: number };

/** Kitap güncellerken gönderilen (kısmi) alan kümesi */
type BookUpdateInput = Partial<BookInput>;

export const api = {
  // --- KULLANICI İŞLEMLERİ ---
  login: async (email: string, password: string) => {
    const response = await axios.post(`${API_URL}/login`, { email, password });
    return response.data;
  },

  register: async (email: string, password: string) => {
    const response = await axios.post(`${API_URL}/register`, { email, password });
    return response.data;
  },

  // --- KİTAP İŞLEMLERİ (GENEL) ---
  getBooks: async () => {
    const response = await axios.get(`${API_URL}/books`);
    return response.data;
  },

  // --- MÜŞTERİ SATIN ALMA ---
  purchaseBooks: async (items: { bookId: number; quantity: number; price: number }[]) => {
    const response = await axios.post(`${API_URL}/books/purchase`, { items });
    return response.data;
  },

  // --- ADMİN KİTAP İŞLEMLERİ ---
  addBook: async (data: BookInput) => {
    const response = await axios.post(`${API_URL}/admin/books`, data);
    return response.data;
  },

  updateBook: async (id: string, data: BookUpdateInput) => {
    const response = await axios.put(`${API_URL}/admin/books/${id}`, data);
    return response.data;
  },

  updateBookPrice: async (id: string, price: number) => {
    const response = await axios.patch(`${API_URL}/admin/books/${id}`, { price });
    return response.data;
  },

  deleteBook: async (id: string) => {
    const response = await axios.delete(`${API_URL}/admin/books/${id}`);
    return response.data;
  },

  // --- VERİTABANI YÖNETİMİ ---
  resetDB: async () => {
    const response = await axios.post(`${API_URL}/admin/reset`);
    return response.data;
  },

  corruptDB: async () => {
    const response = await axios.post(`${API_URL}/admin/corrupt`);
    return response.data;
  },

  cleanCorruptDB: async () => {
    const response = await axios.post(`${API_URL}/admin/clean`);
    return response.data;
  },

  // --- SATIŞ İSTATİSTİKLERİ ---
  getSalesStats: async () => {
    const response = await axios.get(`${API_URL}/books/stats`);
    return response.data;
  },
};