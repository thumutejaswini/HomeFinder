import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "../pages/Home/Home";
import PropertyList from "../pages/PropertyList/PropertyList";
import PropertyDetails from "../pages/PropertyDetails/PropertyDetails";
import BuyerRegister from "../pages/Buyer/BuyerRegister";
import BuyerLogin from "../pages/Buyer/BuyerLogin";
import SellerLogin from "../pages/Seller/SellerLogin";
import SellerRegister from "../pages/Seller/SellerRegister";
import Register from "../pages/Auth/Register";
import Login from "../pages/Auth/Login";
import SellerDashboard from "../pages/Seller/SellerDashboard";
import AddProperty from "../pages/Seller/AddProperty";
import MyProperties from "../pages/Seller/MyProperties";
import Enquiries from "../pages/Seller/Enquiries";
import SellerProfile from "../pages/Seller/SellerProfile";
import BuyerDashboard from "../pages/Buyer/BuyerDashboard";
import SavedProperties from "../pages/Buyer/SavedProperties";
// import BuyerPropertyDetails from "../pages/Buyer/BuyerPropertyDetails";
import ContactSeller from "../pages/Buyer/ContactSeller";
import ScheduleVisit from "../pages/Buyer/ScheduleVisit";
import BuyerProfile from "../pages/Buyer/BuyerProfile";
import About from "../pages/About/About";
import Contact from "../pages/Contact/Contact";
import FAQ from "../pages/FAQ/FAQ";
import AdminLogin from "../pages/Admin/AdminLogin";
import AdminDashboard from "../pages/Admin/AdminDashboard";
import ManageProperties from "../pages/Admin/ManageProperties";
import ManageUsers from "../pages/Admin/ManageUsers";
function AppRoutes() {
  return (
    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Home />} />

        <Route
          path="/properties"
          element={<PropertyList />}
        />
        <Route
          path="/property/:id"
          element={<PropertyDetails />}
        />
        <Route
          path="/buyer-register"
          element={<BuyerRegister />}
        />
        <Route
          path="/buyer-login"
          element={<BuyerLogin />}
        />

        <Route
          path="/seller-login"
          element={<SellerLogin />}
        />

        <Route
          path="/seller-register"
          element={<SellerRegister />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        <Route
          path="/login"
          element={<Login />}
        />
        <Route
          path="/seller-dashboard"
          element={<SellerDashboard />}
        />

        <Route
          path="/add-property"
          element={<AddProperty />}
        />
        <Route
          path="/my-properties"
          element={<MyProperties />}
        />
        <Route
          path="/enquiries"
          element={<Enquiries />}
        />
        <Route
          path="/seller-profile"
          element={<SellerProfile />}
        />
        <Route
          path="/buyer-dashboard"
          element={<BuyerDashboard />}
        />
        <Route
          path="/saved-properties"
          element={<SavedProperties />}
        />
        {/* <Route
  path="/buyer-property-details"
  element={<BuyerPropertyDetails />}
/> */}
        <Route
          path="/contact-seller"
          element={<ContactSeller />}
        />
        <Route
          path="/schedule-visit"
          element={<ScheduleVisit />}
        />
        <Route
          path="/buyer-profile"
          element={<BuyerProfile />}
        />

        <Route
  path="/about"
  element={<About />}
/>
<Route
  path="/contact"
  element={<Contact />}
/>
<Route
  path="/faq"
  element={<FAQ />}
/>

<Route
  path="/admin-login"
  element={<AdminLogin />}
/>
<Route
  path="/admin-dashboard"
  element={<AdminDashboard />}
/>
<Route
  path="/manage-properties"
  element={<ManageProperties />}
/>
<Route
  path="/manage-users"
  element={<ManageUsers />}
/>
      </Routes>

    </BrowserRouter>
  );
}

export default AppRoutes;