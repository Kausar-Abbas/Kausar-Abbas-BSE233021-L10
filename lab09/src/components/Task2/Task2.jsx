import Navbar from "./Navbar";
import { Button as UiButton, Badge, Card, Alert } from "./ui";

function Task2() {
  return (
    <div>
      <Navbar />

      <div className="kit-content">

        <h2 id="home">
          Component Demonstration
        </h2>

        <h3 id="components">Buttons</h3>

        <div className="component-row">
          <UiButton label="Save" />
          <UiButton label="Delete" variant="danger" />
          <UiButton label="Cancel" variant="outline" />
        </div>

        <h3>Badges</h3>

        <div className="component-row">
          <Badge text="Active" color="green" />
          <Badge text="Pending" color="orange" />
          <Badge text="Premium" color="purple" />
        </div>

        <h3>Alerts</h3>

        <Alert type="success">
          Record saved successfully!
        </Alert>

        <Alert type="error">
          Something went wrong!
        </Alert>

        <h3>Cards</h3>

        <div className="ui-card-grid">

          <Card title="User Profile">
            <p>Name: Kausar Abbas</p>
            <p>Registration: BSE233021</p>

            <Badge text="Verified" color="green" />

            <div className="component-row">
              <UiButton label="Edit" />
              <UiButton label="Remove" variant="danger" />
            </div>
          </Card>

          <Card title="Account Settings">
            <p>Manage your account settings.</p>

            <Badge text="Premium" color="purple" />

            <div className="component-row">
              <UiButton label="Update" />
              <UiButton label="Cancel" variant="outline" />
            </div>
          </Card>

        </div>

        <p id="about">
          Web Engineering - React UI Component Kit
        </p>

      </div>
    </div>
  );
}

export default Task2;
