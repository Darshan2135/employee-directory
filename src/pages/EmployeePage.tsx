import { useCallback, useEffect, useMemo, useState } from "react";
import EmployeeList from "../components/EmployeeList";
import Filter from "../components/Filter";
import Header from "../components/Header";
import Dash from "../components/Dash";
import type { Employee } from "../Models/Employee";
import EmployeeProfile from "../components/EmployeeProfile";
import { ThemeProvider } from "../Context/ThemeContext";
import Feedback from "../components/Feedback";
import useDisclosure from "../hooks/useDisclosure";

const EmployeePage = () => {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState<string>("");
  const [debouncedSearch, setDebouncedSearch] = useState<string>("");
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);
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
         employee.name
         .toLowerCase()
         .includes(debouncedSearch.toLowerCase())
  );
}, [employees, debouncedSearch]);


  const handleSave = useCallback((updatedEmployee: Employee) => {
  setEmployees((prevEmployees) =>
    prevEmployees.map((emp) =>
      emp.id === updatedEmployee.id ? updatedEmployee : emp
    )
  );

  setSelectedEmployee(updatedEmployee);
}, []);

  const handleSelectEmployee = useCallback((employee: Employee) => {
    setSelectedEmployee(employee);
    openProfile();
  }, [openProfile]);

  return (
  <ThemeProvider>
    <div>
      <Header />

      <Dash />

      <Filter search={search} setSearch={setSearch} />

      <Dash />

      {loading ? (
        <p>Loading employees...</p>
      ) : error ? (
        <p role="alert">Error: {error}</p>
      ) : employees.length === 0 ? (
        <p>No employees available.</p>
      ) : (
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
      )}

      <Dash />

      {selectedEmployee && isProfileOpen && (
        <EmployeeProfile
          employee={selectedEmployee}
          onSave={handleSave}
          onClose={closeProfile}
        />
      )}
      <Feedback></Feedback>
    </div>
  </ThemeProvider>
);
};

export default EmployeePage;