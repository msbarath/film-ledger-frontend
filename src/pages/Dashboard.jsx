// Dashboard page for user profile
import { useAuth } from '../context/AuthContext';
import './Dashboard.css';

const Dashboard = () => {
  const { user } = useAuth();

  return (
    <div className="dashboard-page">
      <div className="dashboard-container">
        <div className="dashboard-header">
          <h1>Dashboard</h1>
          <div className="security-badge">Secure Session</div>
        </div>

        <div className="dashboard-grid">
          <div className="dashboard-card">
            <div className="card-icon">User</div>
            <div className="card-content">
              <p>{user?.username}</p>
            </div>
          </div>

          <div className="dashboard-card">
            <div className="card-icon">Email</div>
            <div className="card-content">
              <p>{user?.email}</p>
            </div>
          </div>
        </div>

        <div className="dashboard-info">
          <h2>Account Information</h2>
          <p>Your data is securely stored in your browser's local storage. No information is shared with external servers.</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
