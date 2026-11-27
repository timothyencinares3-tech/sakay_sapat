import { BrowserRouter, Route, Routes, Link } from "react-router-dom";
import Navbar from "./components/common/Navbar";
import Footer from "./components/common/Footer";
import { ToastProvider } from "./components/common/Toast";
import HomePage from "./pages/HomePage";
import BrowsePage from "./pages/BrowsePage";
import CreateFormPage from "./pages/CreateFormPage";
import TrackerPage from "./pages/TrackerPage";
import AdminDashboardPage from "./pages/AdminDashboardPage";

function NotFound() {
  return <main id="main" className="section"><div className="container empty"><h1>404</h1><p>Page not found.</p><Link className="btn btn-primary" to="/">Go home</Link></div></main>;
}

export default function App() {
  return (
    <BrowserRouter>
      <ToastProvider>
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/browse" element={<BrowsePage />} />
          <Route path="/create" element={<CreateFormPage />} />
          <Route path="/tracker" element={<TrackerPage />} />
          <Route path="/admin" element={<AdminDashboardPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <Footer />
      </ToastProvider>
    </BrowserRouter>
  );
}
