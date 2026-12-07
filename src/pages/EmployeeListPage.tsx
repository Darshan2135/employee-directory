import { useEffect } from "react";
import EmployeeList from "../components/EmployeeList";
import EmployeeProfile from "../components/EmployeeProfile";
import { NavLink } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { loadEmployees } from "../store/store";

const EmployeeListPage = () => {
  const dispatch = useAppDispatch();
  const {
    employees,
    loading,
    error,
    selectedEmployee,
    isProfileOpen
  } = useAppSelector((state) => state.employees);

  useEffect(() => {
    if (employees.length === 0) {
      dispatch(loadEmployees());
    }
  }, [dispatch, employees.length]);

  if (loading) {
    return <main className="employee-results"><p>Loading employees...</p></main>;
  }

  if (error) {
    return <main className="employee-results"><p role="alert">Error: {error}</p></main>;
  }

  if (employees.length === 0) {
    return <main className="employee-results"><p>No employees available.</p></main>;
  }

  return (
    <main className="employee-results">
      <nav className="employee-section-nav">
        <NavLink to="/employees/list">Employee List</NavLink>
        <NavLink to="/employees/filter">Filter</NavLink>
        <NavLink to="/employees/17">Employee Details</NavLink>
        <NavLink to="/feedback">Feedback</NavLink>
      </nav>
      <EmployeeList employees={employees} filteredEmployees={false} />
      {selectedEmployee && isProfileOpen && (
        <EmployeeProfile employee={selectedEmployee} />
      )}
    </main>
  );
};

export default EmployeeListPage;
