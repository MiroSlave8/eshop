import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import ProductsPage from "./Pages/ProductsPage";
import Navigation from "./Components/Navigation";
import ProductsCart from "./Pages/ProductsCart";
import "./App.css";
function App() {
  const [products] = useState([
    {
      ID: 1,
      Name: "Nintendo WII",
      ImageLink: "https://i.ebayimg.com/images/g/W28AAOSwu6xmmoPV/s-l960.jpg",
      Description: "Použité, funguje jako novy",
      Price: 670,
      Email: "sigma.male67@gmail.com"
    },
    {
      ID: 2,
      Name: "Nintendo 3DS",
      ImageLink: "https://mario.wiki.gallery/images/thumb/c/ce/Nintendo3DS_3.png/1200px-Nintendo3DS_3.png",
      Description: "Použité, trochu spinavy",
      Price: 921,
      Email: "emulator.master@gmail.com"
    },
    {
      ID: 3,
      Name: "Moje telefoni cislo",
      ImageLink: "https://www.freepnglogos.com/uploads/censored-png/censored-black-white-glitch-aesthetic-png-image-29.png",
      Description: "Nestydˇte se ;)",
      Price: 1,
      Email: "rape.expert@gmail.com"
    }
  ]);
  const removeProduct = (id) => {
    setCart(cart.filter((product) => product.ID !== id));
  };
  const [cart, setCart] = useState([]);
  const addProduct = (productId) => {
    let polozka = products.find(product => product.ID === productId);
    if (polozka) {
      setCart((prevCart) => [...prevCart, { ...polozka }]);
    }
  };
  return (
      <article className="container">
        <nav className="d-flex align-items-center">
          <h1>Nintendo shop (NEOFICIALNÍ🤫)</h1>
        </nav>
        <Navigation />
        <Routes>
          <Route path="/productspage" element={<ProductsPage list={products} Add={addProduct} />}/>
          <Route path="/productscart" element={<ProductsCart list={cart} Remove={removeProduct} />}/>
        </Routes>
      </article>
  );
}
export default App;