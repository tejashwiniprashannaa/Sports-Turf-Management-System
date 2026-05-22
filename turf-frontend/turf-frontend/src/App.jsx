import { Navigate, Route, Routes } from "react-router-dom";

import LoginPage from "./pages/LoginPage";
import DashboardPage from "./pages/DashboardPage";
import TurfPage from "./pages/TurfPage";
import BookingPage from "./pages/BookingPage";
import AnalyticsPage from "./pages/AnalyticsPage";
import MainLayout from "./layouts/MainLayout";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" />} />

      <Route path="/login" element={<LoginPage />} />

      <Route
        path="/"
        element={
          <ProtectedRoute>
            <MainLayout />
          </ProtectedRoute>
        }
      >
        <Route path="dashboard" element={<DashboardPage />} />

        <Route
          path="turfs"
          element={
            JSON.parse(localStorage.getItem("user"))?.role === "ADMIN" ? (
              <TurfPage />
            ) : (
              <h2 style={{ padding: "30px" }}>Unauthorized Access</h2>
            )
          }
        />

        <Route path="bookings" element={<BookingPage />} />
        <Route path="analytics" element={<AnalyticsPage />} />
      </Route>
    </Routes>
  );
}

export default App;