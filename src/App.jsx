import { Routes, Route, Navigate } from "react-router-dom";
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import AddProduct from "./pages/AddProduct";
import Products from "./pages/Products";
import ManageProducts from "./pages/ManageProducts";
import Users from "./pages/Users";
import { useEffect, useState } from "react";
import { initialProducts, initialUsers } from "./data/mockData";

function App() {
  const [products, setProducts] = useState(() => {
    const savedProducts = localStorage.getItem("products");
    return savedProducts ? JSON.parse(savedProducts) : initialProducts;
  });

  const [users, setUsers] = useState(() => {
    const savedUsers = localStorage.getItem("users");
    return savedUsers ? JSON.parse(savedUsers) : initialUsers;
  });

  useEffect(() => {
    localStorage.setItem("products", JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem("users", JSON.stringify(users));
  }, [users]);

  const addProduct = (newProduct) => {
    setProducts((prev) => [{ ...newProduct, id: Date.now() }, ...prev]);
  };

  const updateProduct = (updatedProduct) => {
    setProducts((prev) =>
      prev.map((product) =>
        product.id === updatedProduct.id ? updatedProduct : product
      )
    );
  };

  const deleteProduct = (id) => {
    setProducts((prev) => prev.filter((product) => product.id !== id));
  };

  const changeUserRole = (id, role) => {
    setUsers((prev) =>
      prev.map((user) => (user.id === id ? { ...user, role } : user))
    );
  };

  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" />} />
        <Route
          path="/dashboard"
          element={<Dashboard products={products} users={users} />}
        />
        <Route path="/add-product" element={<AddProduct addProduct={addProduct} />} />
        <Route path="/products" element={<Products products={products} />} />
        <Route
          path="/manage-products"
          element={
            <ManageProducts
              products={products}
              updateProduct={updateProduct}
              deleteProduct={deleteProduct}
            />
          }
        />
        <Route
          path="/users"
          element={<Users users={users} changeUserRole={changeUserRole} />}
        />
      </Routes>
    </Layout>
  );
}

export default App;