import { useEffect, useMemo } from "react";
import EmployeeList from "../components/EmployeeList";
import Dash from "../components/Dash";
import EmployeeProfile from "../components/EmployeeProfile";
import Feedback from "../components/Feedback";
import Filter from "../components/Filter";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import {
  loadEmployees,
  setDebouncedSearch
} from "../store/store";
import "./EmployeePage.css";

const EmployeePage = () => {
  const dispatch = useAppDispatch();
  const theme = useAppSelector((state) => state.theme.theme);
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
    dispatch(loadEmployees());
  }, [dispatch]);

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

  const renderEmployeeContent = () => {
    if (loading) {
      return <p>Loading employees...</p>;
    }

    if (error) {
      return <p role="alert">Error: {error}</p>;
    }

    if (employees.length === 0) {
      return <p>No employees available.</p>;
    }

    return (
      <>
        <EmployeeList
          employees={employees}
          filteredEmployees={false}
        />

        {debouncedSearch.length > 0 && (
          <>
            <Dash />

            {filteredEmployees.length === 0 ? (
              <p>No matching employees found.</p>
            ) : (
              <EmployeeList
                employees={filteredEmployees}
                filteredEmployees={true}
              />
            )}
          </>
        )}
      </>
    );
  };

  return (
    <div data-theme={theme}>
      <Dash />

      <Filter />
      <Dash />

      <main className="employee-results">{renderEmployeeContent()}</main>

      <Dash />

      {selectedEmployee && isProfileOpen && (
        <EmployeeProfile employee={selectedEmployee} />
      )}

      <Feedback />
    </div>
  );
};

export default EmployeePage;