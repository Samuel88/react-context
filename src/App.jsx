import { useState } from "react";
import { ThemeProvider } from "./contexts/ThemeContext";
import MainPage from "./components/MainPage";
import { ProductProvider } from "./contexts/ProductContext";
import { BrowserRouter, Route, Routes } from "react-router";

import Home from './pages/Home';
import ProductSingle from './pages/ProductSingle';
import MainLayout from './layouts/MainLayout';
import NotFound from './pages/NotFound';

function App() {
  return (
    <ThemeProvider>
      <ProductProvider>
        <BrowserRouter>
          <Routes>

            <Route Component={MainLayout}>
              <Route index Component={Home}/>
              <Route path="/products/:productId" Component={ProductSingle} />
              <Route path="*" Component={NotFound} />
            </Route>

          </Routes>
        </BrowserRouter>
      </ProductProvider>
    </ThemeProvider>
  );
}
export default App;
