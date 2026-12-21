import {
  useParams,
  useNavigate
} from "react-router-dom";

import { useFetch } from "../hooks/useFetch";

function StudentDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { data: student, loading, error } = useFetch(
    `https://jsonplaceholder.typicode.com/users/${id}`
  );

  if (loading) {
    return <p>Loading student details...</p>;
  }

  if (error || !student?.id) {
    return (
      <div>
        <p className="error-message">
          {error || "Student not found."}
        </p>

        <button onClick={() => navigate("/students")}>
          Back to Students
        </button>
      </div>
    );
  }

  return (
    <div className="card student-details">

      <div className="avatar">
        {student.name.charAt(0)}
      </div>

      <h1>{student.name}</h1>

      <p><strong>Name:</strong> {student.name}</p>

      <p><strong>Email:</strong> {student.email}</p>

      <p><strong>Phone:</strong> {student.phone}</p>

      <p><strong>City:</strong> {student.address.city}</p>

      <p><strong>Company:</strong> {student.company.name}</p>

      <button onClick={() => navigate(-1)}>
        Back
      </button>

    </div>
  );
}

export default StudentDetails;
