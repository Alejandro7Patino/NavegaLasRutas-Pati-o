import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProducts, getProductsByCategory } from "../data/products";
import ItemList from "../components/ItemList";

function ItemListContainer(){
  const [items, setItems] = useState(null);
  const { categoryId } = useParams();

  useEffect(() => {
    // fuerza estado de carga al cambiar categoría / ruta
    setItems(null);
    const fetcher = categoryId ? getProductsByCategory(categoryId) : getProducts();
    fetcher.then(res => setItems(res));
  }, [categoryId]);

  return (
    <div className="container">
      <div className="header-row">
        <h2>{categoryId ? `Categoría: ${categoryId}` : "Catálogo de productos"}</h2>
      </div>
      <ItemList items={items} />
    </div>
  );
}

export default ItemListContainer;
