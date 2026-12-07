import { useCallback, useEffect, useMemo, useState } from "react";
import type { Employee } from "../Models/Employee";
import EmployeeList from "../components/EmployeeList";
import Dash from "../components/Dash";
import EmployeeProfile from "../components/EmployeeProfile";
import Feedback from "../components/Feedback";
import Filter from "../components/Filter";
import Header from "../components/Header";
import useDisclosure from "../hooks/useDisclosure";
import { ThemeProvider } from "../Context/ThemeContext";
import "./EmployeePage.css";

const EmployeePage = () => {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState<string>("");
  const [debouncedSearch, setDebouncedSearch] = useState<string>("");
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(
    null
  );
  const {
    isOpen: isProfileOpen,
    open: openProfile,
    close: closeProfile
  } = useDisclosure();

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const employeeData: Employee[] = [
          { id: 1, name: "Darshan", role: "developer" },
          { id: 2, name: "spandhan", role: "developer" },
          { id: 3, name: "harsh", role: "cloud" },
          { id: 4, name: "sujith", role: "test" }
        ];

        //throw new Error("Failed to load employees");

        setEmployees(employeeData);
        setError(null);
      } catch {
        setError("Failed to load employees");
      } finally {
        setLoading(false);
      }
    }, 2000);

    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebouncedSearch(search);
    }, 800);

    return () => {
      window.clearTimeout(timer);
    };
  }, [search]);

  const filteredEmployees = useMemo(() => {
    return employees.filter((employee) =>
      employee.name.toLowerCase().includes(debouncedSearch.toLowerCase())
    );
  }, [employees, debouncedSearch]);

  const handleSave = useCallback((updatedEmployee: Employee) => {
    setEmployees((previousEmployees) =>
      previousEmployees.map((employee) =>
        employee.id === updatedEmployee.id ? updatedEmployee : employee
      )
    );

    setSelectedEmployee(updatedEmployee);
  }, []);

  const handleSelectEmployee = useCallback(
    (employee: Employee) => {
      setSelectedEmployee(employee);
      openProfile();
    },
    [openProfile]
  );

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
          onSelect={handleSelectEmployee}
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
                onSelect={handleSelectEmployee}
              />
            )}
          </>
        )}
      </>
    );
  };

  return (
    <ThemeProvider>
      <div className="employee-page">
        <div className="employee-shell">
          <Header />
          <Dash />

          <Filter search={search} setSearch={setSearch} />
          <Dash />

          <main className="employee-results">{renderEmployeeContent()}</main>

          <Dash />

          {selectedEmployee && isProfileOpen && (
            <EmployeeProfile
              employee={selectedEmployee}
              onSave={handleSave}
              onClose={closeProfile}
            />
          )}

          <Feedback />
        </div>
      </div>
    </ThemeProvider>
  );
};

export default EmployeePage;