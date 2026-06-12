import { useEffect, useMemo, useState } from "react";
import EmployeeForm from "./components/EmployeeForm";
import EmployeeList from "./components/EmployeeList";
import SearchBar from "./components/SearchBar";
import { initialEmployees } from "./data/employees";

const EMPLOYEE_STORAGE_KEY = "employee-directory-data";
const THEME_STORAGE_KEY = "employee-directory-theme";

const blankEmployee = {
  name: "",
  email: "",
  department: "IT",
};

function App() {
  const [employees, setEmployees] = useState(() => {
    const savedEmployees = localStorage.getItem(EMPLOYEE_STORAGE_KEY);

    if (!savedEmployees) return initialEmployees;

    try {
      return JSON.parse(savedEmployees);
    } catch {
      return initialEmployees;
    }
  });

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDepartment, setSelectedDepartment] = useState("All");
  const [darkMode, setDarkMode] = useState(() => {
    const savedMode = localStorage.getItem(THEME_STORAGE_KEY);
    if (!savedMode) return false;

    try {
      return JSON.parse(savedMode);
    } catch {
      return false;
    }
  });

  const [formData, setFormData] = useState(blankEmployee);
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    localStorage.setItem(EMPLOYEE_STORAGE_KEY, JSON.stringify(employees));
  }, [employees]);

  useEffect(() => {
    localStorage.setItem(THEME_STORAGE_KEY, JSON.stringify(darkMode));
  }, [darkMode]);

  const departments = useMemo(
    () => ["All", ...new Set(employees.map((employee) => employee.department))],
    [employees],
  );

  const filteredEmployees = employees.filter((employee) => {
    const query = searchTerm.trim().toLowerCase();
    const matchesSearch = employee.name.toLowerCase().includes(query);
    const matchesDepartment =
      selectedDepartment === "All" || employee.department === selectedDepartment;

    return matchesSearch && matchesDepartment;
  });

  const handleFormChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const resetForm = () => {
    setFormData(blankEmployee);
    setIsEditing(false);
    setEditingId(null);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!formData.name.trim() || !formData.email.trim()) return;

    const employeeToSave = {
      id: isEditing ? editingId : Date.now(),
      name: formData.name.trim(),
      email: formData.email.trim(),
      department: formData.department,
    };

    if (isEditing) {
      setEmployees((previous) =>
        previous.map((employee) =>
          employee.id === editingId ? employeeToSave : employee,
        ),
      );
    } else {
      setEmployees((previous) => [employeeToSave, ...previous]);
    }

    resetForm();
  };

  const handleEdit = (employee) => {
    setFormData({
      name: employee.name,
      email: employee.email,
      department: employee.department,
    });
    setEditingId(employee.id);
    setIsEditing(true);
  };

  const handleDelete = (id) => {
    setEmployees((previous) => previous.filter((employee) => employee.id !== id));

    if (editingId === id) {
      resetForm();
    }
  };

  return (
    <main className={darkMode ? "app-shell dark" : "app-shell"}>
      <section className="container">
        <header className="hero-card">
          <div>
            <p className="eyebrow">React assignment</p>
            <h1>Employee Directory Website</h1>
            <p className="hero-text">
              Manage your team, search by name, filter by department, add new records,
              update details, and keep everything saved locally in the browser.
            </p>
          </div>

          <div className="stat-card">
            <strong>{employees.length}</strong>
            <span>Employees</span>
            <small>{selectedDepartment === "All" ? "All departments" : selectedDepartment}</small>
          </div>
        </header>

        <div className="dashboard-grid">
          <EmployeeForm
            formData={formData}
            isEditing={isEditing}
            onChange={handleFormChange}
            onSubmit={handleSubmit}
            onCancel={resetForm}
          />

          <SearchBar
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            department={selectedDepartment}
            departments={departments}
            onDepartmentChange={setSelectedDepartment}
            onToggleTheme={() => setDarkMode((previous) => !previous)}
            darkMode={darkMode}
          />
        </div>

        <EmployeeList
          employees={filteredEmployees}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </section>
    </main>
  );
}

export default App;