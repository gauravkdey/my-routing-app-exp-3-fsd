import { useParams } from "react-router-dom";

function User() {

  const { id } = useParams();

  return (
    <div className="card">
      <h1>User Profile</h1>
      <p>User ID: {id}</p>
      <p>This page uses dynamic routing.</p>
    </div>
  );
}

export default User;