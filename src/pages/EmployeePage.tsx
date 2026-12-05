import { useEffect, useState } from "react";
import EmployeeList from "../components/EmployeeList";
import Filter from "../components/Filter";
import Header from "../components/Header";
import Dash from "../components/Dash";
import type { Employee } from "../Models/Employee";

const EmployeePage = () => {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState<string>("");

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

  const filteredEmployees: Employee[] = employees.filter((employee) =>
    employee.name
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div>
      <Header />
      <Dash />

      <Filter search={search} setSearch={setSearch} />

      <Dash />

      {/* {loading && <p>Loading employees...</p>}

      {!loading && error && (
        <p role="alert">Error: {error}</p>
      )}

      {!loading && !error && employees.length === 0 && (
        <p>No employees available.</p>
      )}

      {!loading && !error && employees.length > 0 && (
        <>
          <EmployeeList
            employees={employees}
            filteredEmployees={false}
          />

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
      )} */}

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
          />

          {search.length > 0 && (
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
      )}

      <Dash />
    </div>
  );
};

export default EmployeePage;