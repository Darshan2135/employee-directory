import type { Employee } from "../Models/Employee";

interface EmployeeListProps {
    employees:Employee[];
    filteredEmployees:boolean;
}
const EmployeeList = ({ employees, filteredEmployees }:EmployeeListProps) => {
    if(employees.length===0){
        return (
            <p>No Employee Found</p>
        );
    }
  return (
    <div>
        <h3>{filteredEmployees ? "Filtered Employee List" : "All Employee List"}</h3>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>NAME</th>
            <th>ROLE</th>
          </tr>
        </thead>

        <tbody>
          {employees.map((e) => (
            <tr
              key={e.id}
              onClick={() =>
                window.alert(`Name: ${e.name}\nID: ${e.id}\nRole: ${e.role}`)
              }
            >
              <td>{e.id}</td>
              <td>{e.name}</td>
              <td>{e.role}</td>
            </tr>
          ))}
          //table body is populated with employee data, and clicking on a row shows an alert with the employee's details.
        </tbody>
      </table>
    </div>
  );
};

export default EmployeeList
