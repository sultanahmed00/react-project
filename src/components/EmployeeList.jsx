import EmployeeCard from "./EmployeeCard";

function EmployeeList({ employees, onEdit, onDelete }) {
  if (employees.length === 0) {
    return (
      <section className="panel empty-state">
        <h2>No employees match your search.</h2>
        <p>Try another name or department to view more team members.</p>
      </section>
    );
  }

  return (
    <section className="panel">
      <div className="panel-heading">
        <div>
          <p className="eyebrow">Directory</p>
          <h2>Employee cards</h2>
        </div>
        <span className="chip">{employees.length} shown</span>
      </div>

      <div className="employee-grid">
        {employees.map((employee) => (
          <EmployeeCard
            key={employee.id}
            employee={employee}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </div>
    </section>
  );
}

export default EmployeeList;
