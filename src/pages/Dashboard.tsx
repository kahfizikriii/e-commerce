import React, { useState, useMemo, useCallback } from 'react';
import { useProducts } from '../hooks/useProducts';
import type { Product } from '../types';
import ProductForm from '../components/ProductForm';

const DashboardPage: React.FC = () => {
  const { products, addProduct, updateProduct, deleteProduct } = useProducts();
  const [showModal, setShowModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    price: '',
    description: '',
    category: '',
    image: '',
  });

  const totalProducts = useMemo(() => products.length, [products]);
  const totalValue = useMemo(
    () => products.reduce((sum, p) => sum + p.price, 0).toFixed(2),
    [products]
  );

  const handleOpenModal = useCallback((product?: Product) => {
    if (product) {
      setEditingProduct(product);
      setFormData({
        title: product.title,
        price: product.price.toString(),
        description: product.description,
        category: product.category,
        image: product.image,
      });
    } else {
      setEditingProduct(null);
      setFormData({ title: '', price: '', description: '', category: '', image: '' });
    }
    setShowModal(true);
  }, []);

  const handleCloseModal = useCallback(() => {
    setShowModal(false);
    setEditingProduct(null);
  }, []);

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      const productData = {
        title: formData.title,
        price: parseFloat(formData.price),
        description: formData.description,
        category: formData.category,
        image: formData.image,
      };

      if (editingProduct) {
        updateProduct(editingProduct.id, productData);
      } else {
        addProduct(productData);
      }
      handleCloseModal();
    },
    [formData, editingProduct, addProduct, updateProduct, handleCloseModal]
  );

  const handleDelete = useCallback(
    (id: number) => {
      if (window.confirm('Are you sure you want to delete this product?')) {
        deleteProduct(id);
      }
    },
    [deleteProduct]
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 py-8">
      <div className="container mx-auto px-6">
        <div className="mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-4">
            Admin Dashboard
          </h1>
          <p className="text-gray-600">Manage your product inventory</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-gradient-to-br from-purple-500 to-pink-500 text-white p-6 rounded-2xl shadow-xl">
            <div className="text-4xl mb-2">📦</div>
            <div className="text-3xl font-bold">{totalProducts}</div>
            <div className="text-purple-100">Total Products</div>
          </div>
          <div className="bg-gradient-to-br from-pink-500 to-red-500 text-white p-6 rounded-2xl shadow-xl">
            <div className="text-4xl mb-2">💰</div>
            <div className="text-3xl font-bold">${totalValue}</div>
            <div className="text-pink-100">Total Value</div>
          </div>
          <div className="bg-gradient-to-br from-red-500 to-orange-500 text-white p-6 rounded-2xl shadow-xl">
            <div className="text-4xl mb-2">🏷</div>
            <div className="text-3xl font-bold">
              {new Set(products.map((p) => p.category)).size}
            </div>
            <div className="text-red-100">Categories</div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-800">Product Management</h2>
            <button
              onClick={() => handleOpenModal()}
              className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-3 rounded-xl font-bold hover:shadow-lg transition-all"
            >
              ➕ Add New Product
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-gray-200">
                  <th className="text-left py-4 px-4">Image</th>
                  <th className="text-left py-4 px-4">Title</th>
                  <th className="text-left py-4 px-4">Category</th>
                  <th className="text-left py-4 px-4">Price</th>
                  <th className="text-left py-4 px-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr
                    key={product.id}
                    className="border-b border-gray-100 hover:bg-purple-50 transition-colors"
                  >
                    <td className="py-4 px-4">
                      <img
                        src={product.image}
                        alt={product.title}
                        className="w-12 h-12 object-contain rounded"
                      />
                    </td>
                    <td className="py-4 px-4 font-semibold text-gray-800 max-w-xs truncate">
                      {product.title}
                    </td>
                    <td className="py-4 px-4 text-gray-600">{product.category}</td>
                    <td className="py-4 px-4 font-bold text-purple-600">${product.price}</td>
                    <td className="py-4 px-4">
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleOpenModal(product)}
                          className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors"
                        >
                          ✏ Edit
                        </button>
                        <button
                          onClick={() => handleDelete(product.id)}
                          className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors"
                        >
                          🗑 Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {showModal && (
          <ProductForm
            formData={formData}
            setFormData={setFormData}
            onSubmit={handleSubmit}
            onCancel={handleCloseModal}
            editingProduct={editingProduct}
          />
        )}
      </div>
    </div>
  );
};

export default DashboardPage;