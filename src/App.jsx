import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import NavBar from "./components/NavBar";
import ItemListContainer from "./containers/ItemListContainer";
import ItemDetailContainer from "./containers/ItemDetailContainer";

function App() {
  return (
    <BrowserRouter>
      <NavBar />
      <main>
        <Routes>
          <Route path="/" element={<ItemListContainer />} />
          <Route path="/category/:categoryId" element={<ItemListContainer />} />
          <Route path="/item/:id" element={<ItemDetailContainer />} />
          <Route path="*" element={
            <div className="container">
              <h2>404 - Página no encontrada</h2>
              <p>Volvé al <Link to="/">inicio</Link></p>
            </div>
          } />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;
