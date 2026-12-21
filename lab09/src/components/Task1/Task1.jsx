import ProfileCard from "./ProfileCard";

function Task1() {
  return (
    <div className="profile-grid">

      <ProfileCard
        name="Kausar Abbas"
        role="Developer"
        email="kausar@example.com"
        isActive={true}
      />

      <ProfileCard
        name="Ali"
        role="Designer"
        email="ali@example.com"
        isActive={false}
      />

      <ProfileCard
        name="Ahmed"
        role="Tester"
        email="ahmed@example.com"
        isActive={true}
      />

      <ProfileCard
        name="Sara"
        isActive={false}
      />

    </div>
  );
}

export default Task1;
