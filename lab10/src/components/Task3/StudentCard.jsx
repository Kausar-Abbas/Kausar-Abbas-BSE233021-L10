import { Link } from "react-router-dom";

function StudentCard({ student }) {
  const initials = student.name.split(" ").map(part => part[0]).slice(0, 2).join("");

  return (
    <tr className="student-row">
      <td>
        <div className="student-name">
          <span className="avatar">{initials}</span>
          <strong>{student.name}</strong>
        </div>
      </td>
      <td>{student.email}</td>
      <td>{student.address.city}</td>
      <td><Link className="table-action" to={`/students/${student.id}`}>View details</Link></td>
    </tr>
  );
}

export default StudentCard;
