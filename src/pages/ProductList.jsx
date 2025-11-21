import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Plus } from 'lucide-react';
import api from '../services/api';
import ProductItem from '../components/ProductItem';

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const EXAMPLE_PRODUCT = {
    id: 'example-1', 
    name: 'test',
    price: '250000',
    stock: 100,
    image: '/public/blabla',
  };

  const handleEdit = (id) => alert(`editing product with ID: ${id}`);
  const handleDelete = (id) => alert(`deleting product with ID: ${id}`);


  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await api.get('/products');
        setProducts(response.data);
      } catch (error) {
        console.error("failed to fetch products", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) return (
    <div className="">
      <div className="">loading...</div>
    </div>
  );

  const productsToDisplay = products.length > 0 ? products : [];
  const combinedProducts = [EXAMPLE_PRODUCT, ...productsToDisplay];


  return (
    <div className="">
      <div className="">
        <div className="">
          <h1 className="">Products</h1>
          <Link 
            to="/add" 
            className=""
          >
            <Plus className="" /> Add Product
          </Link>
        </div>

        <div className="">
          {combinedProducts.map((product) => (
            <ProductItem 
              key={product.id} 
              product={product} 
              onEdit={() => handleEdit(product.id)}
              onDelete={() => handleDelete(product.id)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductList;