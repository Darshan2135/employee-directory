import type { Employee } from "../Models/Employee";

interface EmployeeListProps {
  employees: Employee[];
  filteredEmployees: boolean;
  onSelect: (employee: Employee) => void;
}

const EmployeeList = ({
  employees,
  filteredEmployees,
  onSelect
}: EmployeeListProps) => {
  if (employees.length === 0) {
    return <p>No Employee Found</p>;
  }

  const heading = filteredEmployees
    ? "Filtered Employee List"
    : "All Employee List";

  return (
    <section className="employee-list">
      <h3>{heading}</h3>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>NAME</th>
            <th>ROLE</th>
          </tr>
        </thead>

        <tbody>
          {employees.map((employee) => (
            <tr key={employee.id} onClick={() => onSelect(employee)}>
              <td>{employee.id}</td>
              <td>{employee.name}</td>
              <td>{employee.role}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
};

export default EmployeeList;
