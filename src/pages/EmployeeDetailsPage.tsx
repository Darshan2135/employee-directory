import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { loadEmployees } from "../store/store";
import EmployeeDetailsTemplate from "../templates/EmployeeDetailsTemplate";
import { NavLink } from "react-router-dom";

const EmployeeDetailsPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { employees, loading, error } = useAppSelector((state) => state.employees);
  const [selectedId, setSelectedId] = useState(id ?? "17");

  useEffect(() => {
    if (employees.length === 0) {
      dispatch(loadEmployees());
    }
  }, [dispatch, employees.length]);

  if (loading) {
    return <main className="employee-detail"><p>Loading employee details...</p></main>;
  }

  if (error) {
    return <main className="employee-detail"><p role="alert">Error: {error}</p></main>;
  }

  const employee = employees.find((item) => item.id === Number(id)) ?? null;

  return (
    <>
      <nav className="employee-section-nav">
        <NavLink to="/employees/list">Employee List</NavLink>
        <NavLink to="/employees/filter">Filter</NavLink>
        <NavLink to="/employees/17">Employee Details</NavLink>
        <NavLink to="/feedback">Feedback</NavLink>
      </nav>
      <EmployeeDetailsTemplate
      employee={employee}
      id={id ?? ""}
      selectedId={selectedId}
      onSelectedIdChange={setSelectedId}
      onOpenEmployee={(employeeId) => navigate(`/employees/${employeeId}`)}
      onBack={() => navigate("/")}
      />
    </>
  );
};

export default EmployeeDetailsPage;
