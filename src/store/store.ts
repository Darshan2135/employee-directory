import { configureStore, createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { Employee } from "../Models/Employee";
import authReducer from "../features/auth/authSlice";

export type Theme = "light" | "dark";

interface ThemeState {
  theme: Theme;
}

const themeInitialState: ThemeState = { theme: "light" };

const themeSlice = createSlice({
  name: "theme",
  initialState: themeInitialState,
  reducers: {
    toggleTheme: (state) => {
      state.theme = state.theme === "light" ? "dark" : "light";
    }
  }
});

export const { toggleTheme } = themeSlice.actions;

interface EmployeeState {
  employees: Employee[];
  loading: boolean;
  error: string | null;
  search: string;
  debouncedSearch: string;
  selectedEmployee: Employee | null;
  isProfileOpen: boolean;
}

const employeeInitialState: EmployeeState = {
  employees: [],
  loading: true,
  error: null,
  search: "",
  debouncedSearch: "",
  selectedEmployee: null,
  isProfileOpen: false
};

export const loadEmployees = createAsyncThunk<Employee[]>(
  "employees/loadEmployees",
  async () => {
    await new Promise((resolve) => window.setTimeout(resolve, 2000));

    return [
      { id: 17, name: "Darshan", role: "developer" },
      { id: 2, name: "spandhan", role: "developer" },
      { id: 3, name: "harsh", role: "cloud" },
      { id: 4, name: "sujith", role: "test" }
    ];
  }
);

const employeeSlice = createSlice({
  name: "employees",
  initialState: employeeInitialState,
  reducers: {
    setSearch: (state, action: PayloadAction<string>) => {
      state.search = action.payload;
    },
    setDebouncedSearch: (state, action: PayloadAction<string>) => {
      state.debouncedSearch = action.payload;
    },
    selectEmployee: (state, action: PayloadAction<Employee>) => {
      state.selectedEmployee = action.payload;
      state.isProfileOpen = true;
    },
    updateEmployee: (state, action: PayloadAction<Employee>) => {
      state.employees = state.employees.map((employee) =>
        employee.id === action.payload.id ? action.payload : employee
      );
      state.selectedEmployee = action.payload;
    },
    closeProfile: (state) => {
      state.isProfileOpen = false;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadEmployees.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loadEmployees.fulfilled, (state, action) => {
        state.employees = action.payload;
        state.loading = false;
      })
      .addCase(loadEmployees.rejected, (state) => {
        state.loading = false;
        state.error = "Failed to load employees";
      });
  }
});

export const {
  setSearch,
  setDebouncedSearch,
  selectEmployee,
  updateEmployee,
  closeProfile
} = employeeSlice.actions;

interface FeedbackState {
  name: string;
  message: string;
}

const feedbackInitialState: FeedbackState = { name: "", message: "" };

const feedbackSlice = createSlice({
  name: "feedback",
  initialState: feedbackInitialState,
  reducers: {
    setFeedbackName: (state, action: PayloadAction<string>) => {
      state.name = action.payload;
    },
    setFeedbackMessage: (state, action: PayloadAction<string>) => {
      state.message = action.payload;
    },
    clearFeedback: () => feedbackInitialState
  }
});

export const {
  setFeedbackName,
  setFeedbackMessage,
  clearFeedback
} = feedbackSlice.actions;

export const store = configureStore({
  reducer: {
    theme: themeSlice.reducer,
    auth: authReducer,
    employees: employeeSlice.reducer,
    feedback: feedbackSlice.reducer
  }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
