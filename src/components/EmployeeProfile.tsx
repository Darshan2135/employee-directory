
import {
  useEffect,
  useReducer,
  useRef,
  useState
} from "react";
import type { FormEvent } from "react";
import type { Employee } from "../Models/Employee";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { closeProfile, updateEmployee } from "../store/store";

interface EmployeeProfileProps {
  employee: Employee;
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

const saveStatusReducer = (
  _state: SaveStatus,
  action: SaveAction
): SaveStatus => {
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

const EmployeeProfile = ({ employee }: EmployeeProfileProps) => {
  const theme = useAppSelector((state) => state.theme.theme);
  const dispatch = useAppDispatch();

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

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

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
        dispatch(updateEmployee({
          ...employee,
          name: name.trim(),
          role: role.trim()
        }));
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
    <section className="employee-profile" data-theme={theme}>
      <h2>Employee Profile Editor</h2>
      <button type="button" onClick={() => dispatch(closeProfile())}>
        Close editor
      </button>

      <p>ID: {employee.id}</p>

      <form onSubmit={handleSubmit}>
        <div>
          <label>Employee Name:</label>
          <input
            type="text"
            value={name}
            ref={nameInputRef}
            onChange={(event) => {
              setName(event.target.value);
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
            onChange={(event) => {
              setRole(event.target.value);
              dispatchSaveStatus({ type: "reset" });
            }}
          />
        </div>

        <br />

        <button type="submit" disabled={saveStatus.status === "saving"}>
          {saveStatus.status === "saving" ? "Saving..." : "Save Changes"}
        </button>
      </form>

      {saveStatus.status === "saved" && (
        <p role="status">Employee saved.</p>
      )}
      {saveStatus.status === "error" && (
        <p role="alert">{saveStatus.message}</p>
      )}
    </section>
  );
};

export default EmployeeProfile;
