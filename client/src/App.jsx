import React, { useEffect } from "react";
import { Route, Routes } from "react-router-dom";
import Authlayout from "./components/auth/Layout";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import AdminLayout from "./components/admin-view/Layout";
import AdminDashboard from "./pages/admin-view/Dashboard";
import AdminProducts from "./pages/admin-view/Products";
import AdminOrders from "./pages/admin-view/Orders";
import AdminFeatures from "./pages/admin-view/Features";
import ShoppingLayout from "./components/shopping-view/Layout";
import NotFoundPage from "./pages/Not-found";
import Home from "./pages/shopping-view/Home";
import Listing from "./pages/shopping-view/Listing";
import CheckoutPage from "./pages/shopping-view/CheckoutPage";
import Account from "./pages/shopping-view/Account";
import CheckAuth from "./components/common/Check-auth";
import UnauthPage from "./pages/unauth-page";
import { Toaster } from "./components/ui/sonner";
import { useDispatch, useSelector } from "react-redux";
import { checkAuth } from "./store/auth-slice";
import { Skeleton } from "./components/ui/skeleton";
import Addadmin from "./pages/admin-view/Addadmin";

import AboutUs from "./pages/shopping-view/AboutUs";
import ContactUs from "./pages/shopping-view/ContactUs";
import Messages from "./pages/admin-view/Messages";
import PaypalReturnPage from "./pages/shopping-view/Paypal-return";
import PaymentSuccessPage from "./pages/shopping-view/Payment-success";
import SearchProduct from "./pages/shopping-view/Search";

const App = () => {

  const { user, isAuthenticated, isLoading } = useSelector(
    (state) => state.auth
  );
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(checkAuth());
  }, [dispatch]);

  if (isLoading) return <Skeleton className="w-[800] bg-black h-[600px]" />;


  return (
    <div className="flex flex-col overflow-hidden bg-white">
      <Routes>
        {/* Parent route */}
        <Route path="/auth" element={
          <CheckAuth isAuthenticated={isAuthenticated} user={user}>
            <Authlayout />
          </CheckAuth>
        }>
          {/* Nested routes */}
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} /> {/* ✅ removed leading slash */}
        </Route>

        <Route path="/admin" element={
          <CheckAuth isAuthenticated={isAuthenticated} user={user}>
            <AdminLayout />
          </CheckAuth>
        }>
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="products" element={<AdminProducts />} />
          <Route path="orders" element={<AdminOrders />} />
          <Route path="features" element={<AdminFeatures />} />
          <Route path="add-admin" element={<Addadmin />} />
          <Route path="messages" element={<Messages />} />
        </Route>

        <Route path="/shop" element={
          <CheckAuth isAuthenticated={isAuthenticated} user={user}>
            <ShoppingLayout />
          </CheckAuth>
        }>
          <Route path="home" element={<Home />} />
          <Route path="listing" element={<Listing />} />
          <Route path="checkout" element={<CheckoutPage />} />
          <Route path="account" element={<Account />} />
          <Route path="aboutus" element={<AboutUs />} />
          <Route path="contactus" element={<ContactUs />} />
          <Route path="paypal-return" element={<PaypalReturnPage />} />
          <Route path="payment-success" element={<PaymentSuccessPage />} />
          <Route path="search" element={<SearchProduct />}/>
        </Route>

        <Route path="*" element={<NotFoundPage />} />
        <Route path="/unauth-page" element={<UnauthPage />} />
      </Routes>
      <Toaster />
    </div>
  );
};

export default App;
