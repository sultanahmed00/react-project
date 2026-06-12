function EmployeeCard({ employee, onEdit, onDelete }) {
  const initials = employee.name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <article className="employee-card">
      <div className="employee-head">
        <div className="avatar-badge" aria-label={employee.name}>
          {initials}
        </div>

        <span className="department-tag">{employee.department}</span>
      </div>

      <div className="employee-copy">
        <h3>{employee.name}</h3>
        <p>{employee.email}</p>
      </div>

      <div className="card-actions">
        <button type="button" className="ghost-button" onClick={() => onEdit(employee)}>
          Edit
        </button>
        <button
          type="button"
          className="danger-button"
          onClick={() => onDelete(employee.id)}
        >
          Delete
        </button>
      </div>
    </article>
  );
}

export default EmployeeCard;
