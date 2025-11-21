import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Upload, Loader2 } from 'lucide-react'; 
import api from '../services/api';

const ProductForm = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: '',
    price: '',
    stock: '',
    image: null
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) setForm(prev => ({ ...prev, image: file }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    const data = new FormData();
    data.append('name', form.name);
    data.append('price', form.price);
    data.append('stock', form.stock);
    if (form.image) data.append('image', form.image);

    try {
      await api.post('/products', data);
      navigate('/');
    } catch (error) {
      console.error("Create failed", error);
      alert('Error creating product. Ensure backend is running.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="">
      <div className="">
        <Link to="/" className="">
          <ArrowLeft className="" /> Back to Inventory
        </Link>
        
        <div className="">
          <h2 className="">Add New Product</h2>

          <form onSubmit={handleSubmit} className="">
            <div>
              <label className="">Product Name</label>
              <input 
                type="text" 
                name="name"
                required
                className=""
                value={form.name}
                onChange={handleChange}
                placeholder="e.g. Wireless Headset"
              />
            </div>

            <div className="">
              <div>
                <label className="">Price</label>
                <input 
                  type="number" 
                  name="price"
                  required
                  className=""
                  value={form.price}
                  onChange={handleChange}
                  placeholder="0"
                />
              </div>
              <div>
                <label className="">Stock</label>
                <input 
                  type="number" 
                  name="stock"
                  required
                  className=""
                  value={form.stock}
                  onChange={handleChange}
                  placeholder="0"
                />
              </div>
            </div>

            <div>
              <label className="">Image</label>
              <label className="">
                <div className="">
                  <Upload className="" />
                  <p className="">
                    {form.image ? form.image.name : "Click to upload image"}
                  </p>
                </div>
                <input type="file" className="hidden" onChange={handleFileChange} accept="image/*" />
              </label>
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className=""
            >
              {loading ? <Loader2 className="w-5 h-5 animate-spin mr-2 inline" /> : null}
              {loading ? 'Creating...' : 'Create Product'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ProductForm;