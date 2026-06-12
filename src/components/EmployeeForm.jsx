import { departmentOptions } from "../data/employees";

function EmployeeForm({ formData, isEditing, onChange, onSubmit, onCancel }) {
  return (
    <section className="panel form-panel">
      <div className="panel-heading">
        <div>
          <p className="eyebrow">Employee form</p>
          <h2>{isEditing ? "Edit employee" : "Add employee"}</h2>
        </div>
        <span className="chip">{isEditing ? "Update details" : "Create record"}</span>
      </div>

      <form className="employee-form" onSubmit={onSubmit}>
        <label>
          Employee name
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={onChange}
            placeholder="Enter employee name"
            required
          />
        </label>

        <label>
          Email address
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={onChange}
            placeholder="name@company.com"
            required
          />
        </label>

        <label>
          Department
          <select name="department" value={formData.department} onChange={onChange}>
            {departmentOptions.map((department) => (
              <option key={department} value={department}>
                {department}
              </option>
            ))}
          </select>
        </label>

        <div className="form-actions">
          <button type="submit" className="primary-button">
            {isEditing ? "Update employee" : "Add employee"}
          </button>
          {isEditing ? (
            <button type="button" className="ghost-button" onClick={onCancel}>
              Cancel
            </button>
          ) : null}
        </div>
      </form>
    </section>
  );
}

export default EmployeeForm;
