import { useNavigate } from "react-router-dom";

function Login(){

  const navigate = useNavigate();

  const handleLogin = () =>{
    navigate("/dashboard/profile");
  };

  return(
    <div className="card">

      <h1>🔐 Login</h1>

      <p>Click below to login</p>

      <button onClick={handleLogin}>
        Login Now
      </button>

    </div>
  );
}

export default Login;