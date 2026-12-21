import { useState } from "react";
import { useFetch } from "../hooks/useFetch";
import StudentCard from "../components/Task3/StudentCard";

function Students() {
  const [search, setSearch] = useState("");

  const { data, loading, error } = useFetch(
    "https://jsonplaceholder.typicode.com/users"
  );

  if (loading) {
    return <p>Loading students...</p>;
  }

  if (error) {
    return (
      <p className="error-message">
        Error: {error}
      </p>
    );
  }

  const filtered = (data || []).filter(student =>
    student.name.toLowerCase().includes(
      search.toLowerCase()
    )
  );

  return (
    <div className="directory">
      <div className="directory-toolbar">
        <div>
          <h2>Student directory</h2>
          <p>{filtered.length} students</p>
        </div>
        <input
          aria-label="Search students"
          type="search"
          placeholder="Search students..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>
      {filtered.length === 0 ? (
        <p className="empty-state">No students found.</p>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Student</th><th>Email</th><th>City</th><th><span className="sr-only">Action</span></th></tr>
            </thead>
            <tbody>
              {filtered.map(student => <StudentCard key={student.id} student={student} />)}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default Students;
