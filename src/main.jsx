import { createRoot } from "react-dom/client";
import "./index.styles.scss";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import { UserProvider } from "./context/user-context.component.jsx";
import { ProductProvider } from "./context/product.context.jsx";
import { CartProvider } from "./context/cart.context.jsx";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <UserProvider>
      <ProductProvider>
        <CartProvider>
          <App />
        </CartProvider>
      </ProductProvider>
    </UserProvider>
  </BrowserRouter>,
);
