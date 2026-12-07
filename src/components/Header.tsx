
import { useContext } from "react";
import { ThemeContext } from "../Context/ThemeContext";

const Header = () => {

  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error("Header must be inside ThemeProvider");
  }

  const { theme, toggleTheme } = context;

  return (
    <div
      style={{
        backgroundColor: theme === "light" ? "white" : "#222",
        color: theme === "light" ? "black" : "white",
        padding: "20px"
      }}
    >
      <h1>EMPLOYEE DIRECTORY</h1>

      <button onClick={toggleTheme}>
        Switch to {theme === "light" ? "Dark" : "Light"} Mode
      </button>

      <hr />
    </div>
  );
};

export default Header;
