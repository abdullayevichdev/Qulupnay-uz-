import React, { useState, useEffect } from 'react';
import { Search, Filter, Plus, Edit2, Trash2, Image as ImageIcon, Upload, RefreshCw } from 'lucide-react';
import { collection, onSnapshot, query, orderBy, addDoc, deleteDoc, doc, updateDoc } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { db, storage } from '../../firebase';
import { MOCK_PRODUCTS } from '../../data/products';

export const ProductsManagement = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [products, setProducts] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isAdding, setIsAdding] = useState(false);
  const [editingProduct, setEditingProduct] = useState<any>(null);

  // Form state
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('');
  const [stock, setStock] = useState('');
  const [image, setImage] = useState('');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  useEffect(() => {
    const q = query(collection(db, 'products'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const productsData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setProducts(productsData);
      setIsLoading(false);
    }, (error) => {
      console.error("Error fetching products:", error);
      setIsLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const syncMockData = async () => {
    if (window.confirm('Are you sure you want to sync mock products to Firestore?')) {
      try {
        setIsLoading(true);
        for (const product of MOCK_PRODUCTS) {
          await addDoc(collection(db, 'products'), {
            ...product,
            createdAt: new Date().toISOString(),
          });
        }
        alert('Sync complete!');
      } catch (error) {
        console.error("Error syncing products:", error);
        alert("Failed to sync products.");
      } finally {
        setIsLoading(false);
      }
    }
  };

  const filteredProducts = products.filter(product => 
    (product.name && product.name.toLowerCase().includes(searchTerm.toLowerCase())) || 
    (product.category && product.category.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setImageFile(e.target.files[0]);
      // Create a local preview URL
      setImage(URL.createObjectURL(e.target.files[0]));
    }
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setIsUploading(true);
      let imageUrl = image;

      // Upload image if a new file was selected
      if (imageFile) {
        const storageRef = ref(storage, `products/${Date.now()}_${imageFile.name}`);
        const snapshot = await uploadBytes(storageRef, imageFile);
        imageUrl = await getDownloadURL(snapshot.ref);
      }

      const productData = {
        name,
        description,
        price: Number(price),
        category,
        stock: Number(stock),
        image: imageUrl,
        updatedAt: new Date().toISOString(),
      };

      if (editingProduct) {
        await updateDoc(doc(db, 'products', editingProduct.id), productData);
      } else {
        await addDoc(collection(db, 'products'), {
          ...productData,
          createdAt: new Date().toISOString(),
        });
      }

      setIsAdding(false);
      setEditingProduct(null);
      resetForm();
    } catch (error) {
      console.error("Error saving product:", error);
      alert("Failed to save product.");
    } finally {
      setIsUploading(false);
    }
  };

  const handleDeleteProduct = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await deleteDoc(doc(db, 'products', id));
      } catch (error) {
        console.error("Error deleting product:", error);
        alert("Failed to delete product.");
      }
    }
  };

  const handleEditProduct = (product: any) => {
    setEditingProduct(product);
    setName(product.name);
    setDescription(product.description || '');
    setPrice(product.price.toString());
    setCategory(product.category);
    setStock(product.stock?.toString() || '0');
    setImage(product.image || '');
    setImageFile(null);
    setIsAdding(true);
  };

  const resetForm = () => {
    setName('');
    setDescription('');
    setPrice('');
    setCategory('');
    setStock('');
    setImage('');
    setImageFile(null);
  };

  return (
    <div className="bg-white rounded-2xl border border-[#E5E5E5] shadow-sm overflow-hidden">
      <div className="p-6 border-b border-[#E5E5E5] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h3 className="text-xl font-bold">Products Management</h3>
          <p className="text-sm text-[#666666]">Add, edit, or remove cakes</p>
        </div>
        <div className="flex gap-3 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#999999]" size={16} />
            <input 
              type="text" 
              placeholder="Search products..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-[#F7F7F9] rounded-xl text-sm border border-transparent focus:border-[#1A1A1A] focus:bg-white transition-all outline-none"
            />
          </div>
          <button className="p-2 bg-[#F7F7F9] rounded-xl text-[#666666] hover:text-[#1A1A1A] hover:bg-[#F0F0F0] transition-colors border border-transparent" onClick={syncMockData} title="Sync Mock Data">
            <RefreshCw size={20} />
          </button>
          <button className="p-2 bg-[#F7F7F9] rounded-xl text-[#666666] hover:text-[#1A1A1A] hover:bg-[#F0F0F0] transition-colors border border-transparent">
            <Filter size={20} />
          </button>
          <button 
            onClick={() => {
              resetForm();
              setEditingProduct(null);
              setIsAdding(true);
            }}
            className="flex items-center gap-2 px-4 py-2 bg-[#1A1A1A] text-white rounded-xl text-sm font-medium hover:bg-black transition-colors"
          >
            <Plus size={18} />
            Add Cake
          </button>
        </div>
      </div>
      
      {isAdding && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl">
            <h4 className="font-bold text-lg mb-4">{editingProduct ? 'Edit Product' : 'Add New Product'}</h4>
            <form onSubmit={handleSaveProduct} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#666666] mb-1">Product Name</label>
                <input required type="text" value={name} onChange={e => setName(e.target.value)} className="w-full p-2 border border-[#E5E5E5] rounded-lg" />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#666666] mb-1">Category</label>
                <input required type="text" value={category} onChange={e => setCategory(e.target.value)} className="w-full p-2 border border-[#E5E5E5] rounded-lg" />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#666666] mb-1">Price (UZS)</label>
                <input required type="number" value={price} onChange={e => setPrice(e.target.value)} className="w-full p-2 border border-[#E5E5E5] rounded-lg" />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#666666] mb-1">Stock</label>
                <input required type="number" value={stock} onChange={e => setStock(e.target.value)} className="w-full p-2 border border-[#E5E5E5] rounded-lg" />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-[#666666] mb-1">Description</label>
                <textarea required value={description} onChange={e => setDescription(e.target.value)} className="w-full p-2 border border-[#E5E5E5] rounded-lg" rows={3} />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-[#666666] mb-1">Product Image</label>
                <div className="flex items-center gap-4">
                  {image && (
                    <div className="w-16 h-16 rounded-lg overflow-hidden border border-[#E5E5E5] shrink-0">
                      <img src={image} alt="Preview" className="w-full h-full object-cover" />
                    </div>
                  )}
                  <div className="flex-1">
                    <input 
                      type="file" 
                      accept="image/*" 
                      onChange={handleImageChange} 
                      className="hidden" 
                      id="product-image-upload"
                    />
                    <label 
                      htmlFor="product-image-upload"
                      className="flex items-center justify-center gap-2 w-full p-3 border-2 border-dashed border-[#CCCCCC] rounded-lg cursor-pointer hover:border-[#1A1A1A] hover:bg-white transition-colors text-[#666666]"
                    >
                      <Upload size={18} />
                      <span>{imageFile ? imageFile.name : 'Click to upload image'}</span>
                    </label>
                  </div>
                </div>
              </div>
              <div className="sm:col-span-2 flex justify-end gap-2 mt-4">
                <button type="button" onClick={() => setIsAdding(false)} className="px-4 py-2 text-sm font-medium text-[#666666] hover:bg-[#E5E5E5] rounded-lg transition-colors" disabled={isUploading}>Cancel</button>
                <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-[#1A1A1A] hover:bg-[#333333] rounded-lg transition-colors disabled:opacity-50 flex items-center gap-2" disabled={isUploading}>
                  {isUploading ? 'Saving...' : 'Save Product'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-[#F7F7F9] text-[#666666] text-xs font-bold uppercase tracking-widest border-b border-[#E5E5E5]">
              <th className="px-6 py-4 font-medium">Product</th>
              <th className="px-6 py-4 font-medium">Category</th>
              <th className="px-6 py-4 font-medium">Price</th>
              <th className="px-6 py-4 font-medium">Stock</th>
              <th className="px-6 py-4 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E5E5E5]">
            {isLoading ? (
              <tr>
                <td colSpan={5} className="px-6 py-12 text-center text-[#666666]">
                  Loading products...
                </td>
              </tr>
            ) : filteredProducts.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-6 py-12 text-center text-[#666666]">
                  No products found matching your search.
                </td>
              </tr>
            ) : (
              filteredProducts.map((product) => (
                <tr key={product.id} className="hover:bg-[#F7F7F9]/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-[#E5E5E5] flex items-center justify-center text-[#666666] overflow-hidden shrink-0">
                        {product.image ? (
                          <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                        ) : (
                          <ImageIcon size={20} />
                        )}
                      </div>
                      <div>
                        <div className="font-bold text-sm text-[#1A1A1A]">{product.name}</div>
                        <div className="text-xs text-[#666666] truncate max-w-[200px]">{product.description}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-3 py-1 bg-[#F7F7F9] text-[#666666] text-xs font-medium rounded-lg">
                      {product.category}
                    </span>
                  </td>
                  <td className="px-6 py-4 font-medium text-[#1A1A1A]">{product.price.toLocaleString()} UZS</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${product.stock > 10 ? 'bg-green-500' : product.stock > 0 ? 'bg-orange-500' : 'bg-red-500'}`} />
                      <span className="text-sm text-[#666666]">{product.stock > 10 ? `In Stock (${product.stock})` : product.stock > 0 ? `Low Stock (${product.stock})` : 'Out of Stock'}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button onClick={() => handleEditProduct(product)} className="p-2 text-blue-600 hover:bg-blue-50 transition-colors rounded-lg">
                        <Edit2 size={18} />
                      </button>
                      <button onClick={() => handleDeleteProduct(product.id)} className="p-2 text-red-600 hover:bg-red-50 transition-colors rounded-lg">
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
