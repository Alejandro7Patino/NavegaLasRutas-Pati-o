import { NavLink } from "react-router-dom";

const categories = [
  { id: "velas", label: "Velas" },
  { id: "difusores", label: "Difusores" },
  { id: "incienso", label: "Incienso" }
];

function NavBar(){
  return (
    <nav className="navbar">
      <NavLink to="/" className="logo">EcoTienda</NavLink>
      <ul className="nav-links">
        {categories.map(cat => (
          <li key={cat.id}>
            <NavLink
              to={`/category/${cat.id}`}
              className={({isActive}) => isActive ? 'active' : ''}
            >
              {cat.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default NavBar;
