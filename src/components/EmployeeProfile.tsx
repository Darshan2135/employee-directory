
import { useRef, useState, useEffect, useContext, useReducer } from "react";
import type { Employee } from "../Models/Employee";
import { ThemeContext } from "../Context/ThemeContext";

interface EmployeeProfileProps {
  employee: Employee;
  onSave: (updatedEmployee: Employee) => void;
  onClose: () => void;
}

type SaveStatus =
  | { status: "idle" }
  | { status: "saving" }
  | { status: "saved" }
  | { status: "error"; message: string };

type SaveAction =
  | { type: "saving" }
  | { type: "saved" }
  | { type: "error"; message: string }
  | { type: "reset" };

const saveStatusReducer = (_state: SaveStatus, action: SaveAction): SaveStatus => {
  switch (action.type) {
    case "saving":
      return { status: "saving" };
    case "saved":
      return { status: "saved" };
    case "error":
      return { status: "error", message: action.message };
    case "reset":
      return { status: "idle" };
  }
};

const EmployeeProfile = ({
  employee,
  onSave,
  onClose
}: EmployeeProfileProps) => {

  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error("EmployeeProfile must be inside ThemeProvider");
  }

  const { theme } = context;

  const [name, setName] = useState(employee.name);
  const [role, setRole] = useState(employee.role);
  const [saveStatus, dispatchSaveStatus] = useReducer(saveStatusReducer, {
    status: "idle"
  });

  const nameInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setName(employee.name);
    setRole(employee.role);
    nameInputRef.current?.focus();
  }, [employee.id]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!name.trim() || !role.trim()) {
      dispatchSaveStatus({
        type: "error",
        message: "Name and role are required."
      });
      return;
    }

    dispatchSaveStatus({ type: "saving" });

    window.setTimeout(() => {
      try {
        onSave({
          ...employee,
          name: name.trim(),
          role: role.trim()
        });
        dispatchSaveStatus({ type: "saved" });
      } catch {
        dispatchSaveStatus({
          type: "error",
          message: "Could not save employee changes."
        });
      }
    }, 500);
  };

  return (
    <div
      style={{
        backgroundColor: theme === "light" ? "#f5f5f5" : "#333",
        color: theme === "light" ? "black" : "white",
        padding: "20px",
        marginTop: "20px"
      }}
    >
      <h2>Employee Profile Editor</h2>
      <button type="button" onClick={onClose}>Close editor</button>

      <p>ID: {employee.id}</p>

      <form onSubmit={handleSubmit}>
        <div>
          <label>Employee Name:</label>
          <input
            type="text"
            value={name}
            ref={nameInputRef}
            onChange={(e) => {
              setName(e.target.value);
              dispatchSaveStatus({ type: "reset" });
            }}
          />
        </div>

        <br />

        <div>
          <label>Employee Role:</label>
          <input
            type="text"
            value={role}
            onChange={(e) => {
              setRole(e.target.value);
              dispatchSaveStatus({ type: "reset" });
            }}
          />
        </div>

        <br />

        <button type="submit" disabled={saveStatus.status === "saving"}>
          {saveStatus.status === "saving" ? "Saving..." : "Save Changes"}
        </button>
      </form>

      {saveStatus.status === "saved" && <p role="status">Employee saved.</p>}
      {saveStatus.status === "error" && (
        <p role="alert">{saveStatus.message}</p>
      )}
    </div>
  );
};

export default EmployeeProfile;
