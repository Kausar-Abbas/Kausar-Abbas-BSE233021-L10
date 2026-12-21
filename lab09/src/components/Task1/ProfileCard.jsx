function ProfileCard({
  name,
  role = "Not Assigned",
  email = "Not Provided",
  isActive = false
}) {
  return (
    <div className="profile-card">
      <div className="avatar">
        {name.charAt(0)}
      </div>

      <h2>{name}</h2>
      <p>Role: {role}</p>
      <p>Email: {email}</p>

      <span className={isActive ? "active-badge" : "inactive-badge"}>
        {isActive ? "Active" : "Inactive"}
      </span>
    </div>
  );
}

export default ProfileCard;
