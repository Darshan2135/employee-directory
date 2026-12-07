import { NavLink, useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { toggleAuth } from "../features/auth/authSlice";

const HomePage = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const isAuthenticated = useAppSelector((state) => state.auth.isAuthenticated);

  return (
    <>
      <section className="home-intro">
        <h2>Home</h2>
        <div className="home-actions">
          <button type="button" onClick={() => dispatch(toggleAuth())}>
            {isAuthenticated ? "Sign Out" : "Sign In"}
          </button>
          {isAuthenticated && (
            <button type="button" onClick={() => navigate("/employees/17")}>
              View Employee Details
            </button>
          )}
        </div>
        {isAuthenticated && (
          <nav className="employee-section-nav">
            <NavLink to="/employees/list">Employee List</NavLink>
            <NavLink to="/employees/filter">Filter</NavLink>
            <NavLink to="/employees/17">Employee Details</NavLink>
            <NavLink to="/feedback">Feedback</NavLink>
          </nav>
        )}
      </section>
    </>
  );
};

export default HomePage;
