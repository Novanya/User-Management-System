import { useNavigate } from "react-router-dom";
import styles from "./Home.module.css";

function Home() {
  const navigate = useNavigate();

  return (
    <div className={styles.pageWrapper}>
      <div className={styles.card}>
        <h1>Welcome to User Management System</h1>
        <p>Manage your users efficiently and securely 🚀</p>

        <div className={styles.buttonGroup}>
          <button onClick={() => navigate("/login")} className={styles.button}>
            Admin Login
          </button>
          <button
            onClick={() => navigate("/dashboard")}
            className={styles.button}
          >
            Go to Dashboard
          </button>
        </div>

        <div className={styles.features}>
          <div className={styles.feature}>
            <h3>📋 Users List</h3>
            <p>View, edit, and delete users easily.</p>
          </div>
          <div className={styles.feature}>
            <h3>➕ Add Users</h3>
            <p>Add new users with secure passwords.</p>
          </div>
          <div className={styles.feature}>
            <h3>🔒 Protected Routes</h3>
            <p>Only admins can access dashboard features.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
