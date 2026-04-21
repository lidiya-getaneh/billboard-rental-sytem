import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import Home from "./pages/Home";
import Billboards from "./pages/Billboards";
import Login from "./pages/Login";
import Register from "./pages/Register";

import AddBillboard from "./pages/poster/AddBillboard";
import MyBillboards from "./pages/poster/MyBillboards";

import AdminDashboard from "./pages/admin/AdminDashboard";
import ManageBillboards from "./pages/admin/ManageBillboards";
import ManageUsers from "./pages/admin/ManageUsers";
import Reports from "./pages/admin/Reports";
import NotifyUsers from "./pages/admin/NotifyUsers";

import EditBillboard from "./pages/poster/EditBillboard";
import BookingRequests from "./pages/poster/BookingRequests";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="billboards" element={<Billboards />} />
          <Route path="poster/add-billboard" element={<AddBillboard />} />
          <Route path="poster/my-billboards" element={<MyBillboards />} />
          <Route path="poster/edit-billboard/:id" element={<EditBillboard />} />
          <Route path="poster/booking-requests" element={<BookingRequests />} />
          <Route path="admin/dashboard" element={<AdminDashboard />} />
          <Route path="admin/manage-billboards" element={<ManageBillboards />} />
          <Route path="admin/manage-users" element={<ManageUsers />} />
          <Route path="admin/reports" element={<Reports />} />
          <Route path="admin/notify" element={<NotifyUsers />} />
        </Route>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;