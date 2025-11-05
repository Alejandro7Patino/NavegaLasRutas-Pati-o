import { useState } from "react";

function ItemCount({ stock = 10, initial = 1 }) {
  const [count, setCount] = useState(initial);

  const increase = () => setCount(prev => Math.min(prev + 1, stock));
  const decrease = () => setCount(prev => Math.max(prev - 1, 1));

  const addToCart = () => {
    
    alert(`Agregaste ${count} unidades al carrito (simulado).`);
  };

  return (
    <div className="item-count">
      <button onClick={decrease} aria-label="disminuir">-</button>
      <span>{count}</span>
      <button onClick={increase} aria-label="aumentar">+</button>
      <button className="add-btn" onClick={addToCart}>Agregar al carrito</button>
    </div>
  );
}

export default ItemCount;
