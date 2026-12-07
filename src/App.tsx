import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Header from "./components/Header";
import RequireAuth from "./components/RequireAuth";
import EmployeeDetailsPage from "./pages/EmployeeDetailsPage";
import HomePage from "./pages/HomePage";
import EmployeeListPage from "./pages/EmployeeListPage";
import EmployeeFilterPage from "./pages/EmployeeFilterPage";
import FeedbackPage from "./pages/FeedbackPage";
import "./pages/EmployeePage.css";

const App = () => {
  return (
    <BrowserRouter>
      <div className="employee-page">
        <div className="employee-shell">
          <Header />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route element={<RequireAuth />}>
              <Route path="/directory" element={<Navigate to="/employees/list" replace />} />
              <Route path="/employees/list" element={<EmployeeListPage />} />
              <Route path="/employees/filter" element={<EmployeeFilterPage />} />
              <Route path="/feedback" element={<FeedbackPage />} />
              <Route path="/employees" element={<Navigate to="/employees/17" replace />} />
              <Route path="/employees/:id" element={<EmployeeDetailsPage />} />
            </Route>
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
};

export default App;


