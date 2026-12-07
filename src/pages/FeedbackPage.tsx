import { NavLink } from "react-router-dom";
import Feedback from "../components/Feedback";

const FeedbackPage = () => {
  return (
    <main className="employee-detail">
      <nav className="employee-section-nav">
        <NavLink to="/employees/list">Employee List</NavLink>
        <NavLink to="/employees/filter">Filter</NavLink>
        <NavLink to="/employees/17">Employee Details</NavLink>
        <NavLink to="/feedback">Feedback</NavLink>
      </nav>
      <Feedback />
    </main>
  );
};

export default FeedbackPage;
