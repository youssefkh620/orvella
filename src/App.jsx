import "./App.css";
import AppRoutes from "./routes/AppRoutes";
import { ProductsProvider } from "./context/productsContext";

function App() {
  return (
    <ProductsProvider>
      <AppRoutes />
    </ProductsProvider>
  );
}

export default App;
