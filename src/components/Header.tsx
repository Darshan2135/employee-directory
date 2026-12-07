
import { NavLink } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { toggleAuth } from "../features/auth/authSlice";
import { toggleTheme } from "../store/store";

const Header = () => {
  const theme = useAppSelector((state) => state.theme.theme);
  const isAuthenticated = useAppSelector((state) => state.auth.isAuthenticated);
  const dispatch = useAppDispatch();

  return (
    <header className="employee-header" data-theme={theme}>
      <h1>EMPLOYEE DIRECTORY</h1>
      <nav className="employee-nav">
        <NavLink to="/">Home</NavLink>
        {!isAuthenticated && (
          <button type="button" onClick={() => dispatch(toggleAuth())}>Sign In</button>
        )}
        <button type="button" onClick={() => dispatch(toggleTheme())}>
          Switch to {theme === "light" ? "Dark" : "Light"} Mode
        </button>
      </nav>
      {isAuthenticated ? (
        <p className="header-auth-status">Signed in as trainee</p>
      ) : (
        <p className="header-auth-status">Not signed in</p>
      )}
      <hr />
    </header>
  );
};

export default Header;
