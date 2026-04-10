import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();
  const username = localStorage.getItem("username");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    navigate("/");
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center vh-100"
      style={{
        background: "linear-gradient(135deg, #89f7fe, #66a6ff)",
      }}
    >
      <div
        className="card border-0 shadow-lg text-center p-5"
        style={{
          width: "500px",
          borderRadius: "20px",
          background: "rgba(255,255,255,0.9)",
        }}
      >
        <h1 className="fw-bold mb-3">Dashboard 🔐</h1>

        <h4 className="text-primary mb-3">
          Welcome, {username} 👋
        </h4>

        <p className="text-muted fs-5">
          You are successfully logged in.
        </p>

        <div className="mt-4">
          <button
            className="btn btn-danger px-4 py-2 rounded-pill fw-semibold"
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;