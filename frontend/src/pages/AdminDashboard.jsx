import { useAuth } from "../hooks/useAuth";

function AdminDashboard() {
  const { admin } = useAuth();

  return (
    <section>
      <h1>Admin Dashboard</h1>
      <p>Signed in as {admin?.email}</p>
    </section>
  );
}

export default AdminDashboard;
