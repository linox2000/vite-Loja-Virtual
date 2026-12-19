import { createRoot } from "react-dom/client";
import "./index.styles.scss";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import { UserProvider } from "./context/user-context.component.jsx";
import { CartProvider } from "./context/cart.context.jsx";
import { CategorieProvider } from "./context/categories.context.jsx";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <UserProvider>
        <CategorieProvider>
      <CartProvider>
          <App />
      </CartProvider>
        </CategorieProvider>
    </UserProvider>
  </BrowserRouter>,
);
