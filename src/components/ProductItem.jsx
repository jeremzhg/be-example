const ProductItem = ({ product, onEdit, onDelete }) => {
  return (
    <div className="">
      <div className="">
        <div className="">
          {product.image && (
            <img 
              src={`http://localhost:3000${product.image}`} 
              alt={product.name} 
              className=""
            />
          )}
        </div>
        
        <div>
          <div className="">{product.name}</div>
          <div className="">Stock: {product.stock}</div>
        </div>
      </div>
      
      <div className="">
        <div className="">
          Rp {parseInt(product.price).toLocaleString()}
        </div>
        
        <div className="">
            <button onClick={onEdit} className="">
                Edit
            </button>
            <button onClick={onDelete} className="">
                Delete
            </button>
        </div>
      </div>
    </div>
  );
};

export default ProductItem;