import React, { useEffect, useState } from 'react';
import { api } from '../services/api';
import { Plus, Edit2, Trash2, Check, Flame } from 'lucide-react';

export default function MenuPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [newProduct, setNewProduct] = useState({
    nameEn: '', nameAr: '', price: 38, calories: 750, categoryName: 'Smashed Burgers', isBestSeller: true
  });

  useEffect(() => {
    api.getMenu().then(res => {
      setProducts(res.data?.products || []);
      setLoading(false);
    });
  }, []);

  const handleAdd = (e) => {
    e.preventDefault();
    const item = {
      _id: `prod_${Date.now()}`,
      nameEn: newProduct.nameEn,
      nameAr: newProduct.nameAr,
      price: Number(newProduct.price),
      calories: Number(newProduct.calories),
      category: { nameEn: newProduct.categoryName },
      isBestSeller: newProduct.isBestSeller,
      isAvailable: true
    };
    setProducts([item, ...products]);
    setShowModal(false);
    setNewProduct({ nameEn: '', nameAr: '', price: 38, calories: 750, categoryName: 'Smashed Burgers', isBestSeller: true });
  };

  const handleDelete = (id) => {
    setProducts(products.filter(p => p._id !== id));
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-heading font-bold text-white">Product Menu Management</h2>
          <p className="text-xs text-gray-400">Manage burger items, pricing in SAR, categories, and nutrition facts</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 bg-brand-red text-white font-semibold text-xs px-4 py-2.5 rounded-xl shadow hover:bg-brand-darkRed transition"
        >
          <Plus size={16} />
          Add Menu Item
        </button>
      </div>

      {loading ? (
        <div className="text-gray-400">Loading menu...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {products.map((p) => (
            <div key={p._id} className="bg-[#18181c] border border-[#2a2a32] rounded-2xl p-5 shadow-lg flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-heading font-bold text-base text-white">{p.nameEn}</h3>
                    <p className="text-xs text-brand-gold mt-0.5">{p.nameAr}</p>
                  </div>
                  <span className="font-heading font-bold text-lg text-brand-red">
                    {p.price} SAR
                  </span>
                </div>
                <div className="flex items-center gap-2 mt-3">
                  <span className="text-[11px] bg-[#24242e] text-gray-300 px-2 py-0.5 rounded-md border border-[#333340]">
                    {p.category?.nameEn || 'Burgers'}
                  </span>
                  <span className="text-[11px] bg-[#24242e] text-gray-300 px-2 py-0.5 rounded-md border border-[#333340]">
                    🔥 {p.calories} kcal
                  </span>
                  {p.isBestSeller && (
                    <span className="text-[10px] bg-amber-500/20 text-amber-400 font-bold px-2 py-0.5 rounded-md border border-amber-500/30">
                      Best Seller
                    </span>
                  )}
                </div>
              </div>
              <div className="mt-5 pt-3 border-t border-[#25252e] flex items-center justify-between">
                <span className="text-xs text-emerald-400 flex items-center gap-1">
                  <Check size={14} /> In Stock
                </span>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleDelete(p._id)}
                    className="p-1.5 text-gray-500 hover:text-red-400 transition"
                    title="Delete Item"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center p-4 z-50">
          <div className="bg-[#18181c] border border-[#2a2a32] p-6 rounded-2xl w-full max-w-md shadow-2xl">
            <h3 className="text-lg font-bold font-heading text-white mb-4">Add New Menu Item</h3>
            <form onSubmit={handleAdd} className="space-y-4 text-xs">
              <div>
                <label className="text-gray-300 block mb-1">Item Name (English)</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. California Jalapeno Smashed"
                  value={newProduct.nameEn}
                  onChange={e => setNewProduct({...newProduct, nameEn: e.target.value})}
                  className="w-full bg-[#121215] border border-[#2a2a32] p-2.5 rounded-xl text-white focus:outline-none focus:border-brand-red"
                />
              </div>
              <div>
                <label className="text-gray-300 block mb-1">Item Name (Arabic)</label>
                <input
                  type="text"
                  required
                  placeholder="مثال: كاليفورنيا هلابينو سماش"
                  value={newProduct.nameAr}
                  onChange={e => setNewProduct({...newProduct, nameAr: e.target.value})}
                  className="w-full bg-[#121215] border border-[#2a2a32] p-2.5 rounded-xl text-white focus:outline-none focus:border-brand-red"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-gray-300 block mb-1">Price (SAR)</label>
                  <input
                    type="number"
                    required
                    value={newProduct.price}
                    onChange={e => setNewProduct({...newProduct, price: e.target.value})}
                    className="w-full bg-[#121215] border border-[#2a2a32] p-2.5 rounded-xl text-white focus:outline-none focus:border-brand-red"
                  />
                </div>
                <div>
                  <label className="text-gray-300 block mb-1">Calories (kcal)</label>
                  <input
                    type="number"
                    value={newProduct.calories}
                    onChange={e => setNewProduct({...newProduct, calories: e.target.value})}
                    className="w-full bg-[#121215] border border-[#2a2a32] p-2.5 rounded-xl text-white focus:outline-none focus:border-brand-red"
                  />
                </div>
              </div>
              <div className="flex justify-end gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 rounded-xl text-gray-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-brand-red text-white font-semibold px-4 py-2 rounded-xl shadow hover:bg-brand-darkRed"
                >
                  Save Item
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
