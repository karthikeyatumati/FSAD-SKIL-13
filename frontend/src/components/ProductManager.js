import React, { useState, useEffect } from 'react';
import { getProducts, addProduct, updateProduct, deleteProduct } from './api';

function ProductManager() {
  const [products, setProducts] = useState([]);
  const [form, setForm]         = useState({ name: '', category: '', price: '' });
  const [editId, setEditId]     = useState(null);
  const [loading, setLoading]   = useState(true);
  const [msg, setMsg]           = useState({ text: '', type: '' });

  const fetchProducts = () => {
    setLoading(true);
    getProducts()
      .then(r => { setProducts(r.data); setLoading(false); })
      .catch(() => { setLoading(false); showMsg('Failed to fetch products.', 'error'); });
  };

  useEffect(() => { fetchProducts(); }, []);

  const showMsg = (text, type = 'success') => {
    setMsg({ text, type });
    setTimeout(() => setMsg({ text: '', type: '' }), 3000);
  };

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = e => {
    e.preventDefault();
    if (!form.name || !form.category || !form.price) { alert('All fields required!'); return; }
    const payload = { ...form, price: parseFloat(form.price) };
    const call = editId ? updateProduct(editId, payload) : addProduct(payload);
    call.then(() => {
      fetchProducts();
      setForm({ name: '', category: '', price: '' });
      setEditId(null);
      showMsg(editId ? 'Product updated! ✅' : 'Product added! ✅');
    }).catch(() => showMsg('Operation failed.', 'error'));
  };

  const handleEdit = p => {
    setEditId(p.id);
    setForm({ name: p.name, category: p.category, price: p.price });
  };

  const handleDelete = id => {
    if (!window.confirm('Delete this product?')) return;
    deleteProduct(id).then(() => { fetchProducts(); showMsg('Product deleted! ✅'); })
      .catch(() => showMsg('Delete failed.', 'error'));
  };

  return (
    <div>
      {msg.text && <div className={`toast ${msg.type}`}>{msg.text}</div>}

      <div className="form-card">
        <h2>{editId ? '✏️ Update Product' : '➕ Add Product'}</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-row">
            {[['name','Name','text'],['category','Category','text'],['price','Price','number']].map(([n,l,t]) => (
              <div className="form-group" key={n}>
                <label>{l}</label>
                <input type={t} name={n} placeholder={`Enter ${l}`}
                  value={form[n]} onChange={handleChange} step={n==='price'?'0.01':undefined}/>
              </div>
            ))}
          </div>
          <div className="form-actions">
            <button type="submit" className={editId ? 'btn-update' : 'btn-add'}>
              {editId ? '💾 Update' : '➕ Add Product'}
            </button>
            {editId && <button type="button" className="btn-cancel"
              onClick={() => { setEditId(null); setForm({name:'',category:'',price:''}); }}>✕ Cancel</button>}
          </div>
        </form>
      </div>

      <div className="list-card">
        <h2>📦 Products <span className="badge">{products.length}</span></h2>
        {loading ? <div className="spinner">⏳ Loading...</div>
         : products.length === 0 ? <div className="empty-msg">No products found.</div>
         : (
          <table className="data-table">
            <thead><tr><th>ID</th><th>Name</th><th>Category</th><th>Price (₹)</th><th>Actions</th></tr></thead>
            <tbody>
              {products.map(p => (
                <tr key={p.id}>
                  <td>{p.id}</td><td>{p.name}</td>
                  <td><span className="pill">{p.category}</span></td>
                  <td>₹{p.price.toLocaleString()}</td>
                  <td>
                    <button className="btn-edit"   onClick={() => handleEdit(p)}>✏️ Edit</button>
                    <button className="btn-delete" onClick={() => handleDelete(p.id)}>🗑 Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default ProductManager;
