import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Signup from "./Pages/Signup";
import Login from "./Pages/Login";
import Dashboard, {
  DashboardAddContactRoute,
  DashboardContactListRoute,
} from "./Pages/Dashboard";
function App() {
  {/* <Route index element={<Navigate to="add-contact" replace />} /> */}
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />}>
          <Route path="add-contact" element={<DashboardAddContactRoute />} />
          <Route path="contact-list" element={<DashboardContactListRoute />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
