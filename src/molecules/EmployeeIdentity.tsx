import type { Employee } from "../Models/Employee";

interface EmployeeIdentityProps {
  employee: Employee;
}

const EmployeeIdentity = ({ employee }: EmployeeIdentityProps) => {
  return (
    <div>
      <h2>{employee.name}</h2>
      <p>Employee ID: {employee.id}</p>
    </div>
  );
};

export default EmployeeIdentity;
