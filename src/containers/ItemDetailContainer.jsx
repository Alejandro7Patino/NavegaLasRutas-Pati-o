import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProductById } from "../data/products";
import ItemDetail from "../components/ItemDetail";

function ItemDetailContainer(){
  const [product, setProduct] = useState(null);
  const { id } = useParams();

  useEffect(() => {
    // mostrar loader al cambiar de producto
    setProduct(null);
    getProductById(id).then(res => setProduct(res));
  }, [id]);

  return (
    <div className="container">
      {product ? <ItemDetail product={product} /> : <div className="loading">Cargando producto...</div>}
    </div>
  );
}

export default ItemDetailContainer;
