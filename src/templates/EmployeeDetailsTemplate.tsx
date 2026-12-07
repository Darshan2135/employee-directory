import type { FormEvent } from "react";
import type { Employee } from "../Models/Employee";
import Button from "../atoms/Button";
import EmployeeSummaryCard from "../organisms/EmployeeSummaryCard";

interface EmployeeDetailsTemplateProps {
  employee: Employee | null;
  id: string;
  selectedId: string;
  onSelectedIdChange: (id: string) => void;
  onOpenEmployee: (id: string) => void;
  onBack: () => void;
}

const EmployeeDetailsTemplate = ({
  employee,
  id,
  selectedId,
  onSelectedIdChange,
  onOpenEmployee,
  onBack
}: EmployeeDetailsTemplateProps) => {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (selectedId.trim()) {
      onOpenEmployee(selectedId.trim());
    }
  };
  return (
    <main className="employee-detail">
      <h1>Employee Detail</h1>

      <form className="employee-id-picker" onSubmit={handleSubmit}>
        <label htmlFor="employee-id">Employee ID</label>
        <input
          id="employee-id"
          type="number"
          min="1"
          value={selectedId}
          onChange={(event) => onSelectedIdChange(event.target.value)}
          placeholder="Enter employee ID"
        />
        <Button type="submit">Open Employee</Button>
      </form>
      {employee ? (
        <EmployeeSummaryCard employee={employee} />
      ) : (
        <section>
          <h2>Employee not found</h2>
          <p>No employee exists with ID {id}.</p>
        </section>
      )}
      <Button onClick={onBack}>Back to homepage</Button>
    </main>
  );
};

export default EmployeeDetailsTemplate;
