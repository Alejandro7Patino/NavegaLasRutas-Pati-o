import Item from "./Item";

function ItemList({ items }) {
  if (!items) return <div className="loading">Cargando productos...</div>;
  if (items.length === 0) return <div className="loading">No se encontraron productos.</div>;

  return (
    <div className="item-list">
      {items.map((prod) => (
        <Item key={prod.id} product={prod} />
      ))}
    </div>
  );
}

export default ItemList;
