import { Link, Outlet } from "react-router-dom";

function Dashboard() {

  return (
    <div className="card">

      <h1>📊 Dashboard</h1>

      <p>Select an option</p>

      <div className="dashboard-links">

        <Link to="profile">Profile</Link>

        <Link to="settings">Settings</Link>

      </div>

      <hr/>

      <Outlet/>

    </div>
  );

}

export default Dashboard;