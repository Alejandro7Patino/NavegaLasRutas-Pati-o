import { Link } from "react-router-dom";

function Item({ product }) {
  return (
    <div className="item-card">
      <h3>{product.name}</h3>
      <p>Precio: ${product.price}</p>
      <Link to={`/item/${product.id}`} className="detail-btn">Ver detalle</Link>
    </div>
  );
}

export default Item;
