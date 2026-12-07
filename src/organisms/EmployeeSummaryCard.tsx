import type { Employee } from "../Models/Employee";
import EmployeeIdentity from "../molecules/EmployeeIdentity";

interface EmployeeSummaryCardProps {
  employee: Employee;
}

const EmployeeSummaryCard = ({ employee }: EmployeeSummaryCardProps) => {
  return (
    <section className="employee-profile">
      <EmployeeIdentity employee={employee} />
      <p><strong>Role:</strong> {employee.role}</p>
    </section>
  );
};

export default EmployeeSummaryCard;
