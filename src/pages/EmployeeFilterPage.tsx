import { useEffect, useMemo } from "react";
import EmployeeList from "../components/EmployeeList";
import Filter from "../components/Filter";
import EmployeeProfile from "../components/EmployeeProfile";
import { NavLink } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { loadEmployees, setDebouncedSearch } from "../store/store";

const EmployeeFilterPage = () => {
  const dispatch = useAppDispatch();
  const {
    employees,
    loading,
    error,
    search,
    debouncedSearch,
    selectedEmployee,
    isProfileOpen
  } = useAppSelector((state) => state.employees);

  useEffect(() => {
    if (employees.length === 0) {
      dispatch(loadEmployees());
    }
  }, [dispatch, employees.length]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      dispatch(setDebouncedSearch(search));
    }, 800);

    return () => window.clearTimeout(timer);
  }, [dispatch, search]);

  const filteredEmployees = useMemo(() => {
    return employees.filter((employee) =>
      employee.name.toLowerCase().includes(debouncedSearch.toLowerCase())
    );
  }, [employees, debouncedSearch]);

  if (loading) {
    return <main className="employee-results"><p>Loading employees...</p></main>;
  }

  if (error) {
    return <main className="employee-results"><p role="alert">Error: {error}</p></main>;
  }

  return (
    <main className="employee-results">
      <nav className="employee-section-nav">
        <NavLink to="/employees/list">Employee List</NavLink>
        <NavLink to="/employees/filter">Filter</NavLink>
        <NavLink to="/employees/17">Employee Details</NavLink>
        <NavLink to="/feedback">Feedback</NavLink>
      </nav>
      <Filter />
      {debouncedSearch.length === 0 ? (
        <p>Enter a name to filter employees.</p>
      ) : filteredEmployees.length === 0 ? (
        <p>No matching employees found.</p>
      ) : (
        <EmployeeList employees={filteredEmployees} filteredEmployees={true} />
      )}
      {selectedEmployee && isProfileOpen && (
        <EmployeeProfile employee={selectedEmployee} />
      )}
    </main>
  );
};

export default EmployeeFilterPage;
