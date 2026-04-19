import { useNavigate } from "react-router-dom";
import styles from "./Dashboard.module.css";

function Dashboard() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className={styles.pageWrapper}>
      <div className={styles.container}>
        <h1 className={styles.title}>Dashboard</h1>
        <p className={styles.subtitle}>
          Welcome Admin 👋 Manage your users here.
        </p>

        <div className={styles.buttonGroup}>
          <button className={styles.button} onClick={() => navigate("/users")}>
            Users List
          </button>

          <button
            className={styles.button}
            onClick={() => navigate("/add-user")}
          >
            Add User
          </button>

          <button
            className={`${styles.button} ${styles.logout}`}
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
