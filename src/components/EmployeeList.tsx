import type { Employee } from "../Models/Employee";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { selectEmployee } from "../store/store";

interface EmployeeListProps {
  employees: Employee[];
  filteredEmployees: boolean;
}

const EmployeeList = ({
  employees,
  filteredEmployees
}: EmployeeListProps) => {
  const dispatch = useAppDispatch();
  const theme = useAppSelector((state) => state.theme.theme);

  if (employees.length === 0) {
    return <p>No Employee Found</p>;
  }

  const heading = filteredEmployees
    ? "Filtered Employee List"
    : "All Employee List";
  return (
    <section  className="employee-profile" data-theme={theme}>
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
            <tr key={employee.id} onClick={() => dispatch(selectEmployee(employee))}>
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
