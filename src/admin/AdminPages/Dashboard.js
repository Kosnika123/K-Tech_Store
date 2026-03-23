import AdminLayout from "../AdminLayout";
import { FiUsers, FiShoppingCart, FiPackage, FiDollarSign, FiTrendingUp, FiArrowRight } from "react-icons/fi";

function Dashboard() {
  const stats = [
    { title: "Total Sales", value: "$24,800", change: "+12.5%", icon: FiDollarSign, color: "#10b981", bg: "#ecfdf5" },
    { title: "Products", value: "1,234", change: "+8%", icon: FiPackage, color: "#3b82f6", bg: "#eff6ff" },
    { title: "Orders", value: "456", change: "+15%", icon: FiShoppingCart, color: "#8b5cf6", bg: "#f5f3ff" },
    { title: "Users", value: "890", change: "-2.4%", icon: FiUsers, color: "#ef4444", bg: "#fef2f2" },
  ];

  const recentOrders = [
    { id: "#1234", customer: "John Doe", product: "iPhone 15", amount: "$999", status: "Delivered", date: "Jan 15, 2024" },
    { id: "#1235", customer: "Jane Smith", product: "MacBook Pro", amount: "$2,499", status: "Shipped", date: "Jan 14, 2024" },
    { id: "#1236", customer: "Bob Johnson", product: "AirPods", amount: "$199", status: "Pending", date: "Jan 13, 2024" },
  ];

  return (
    <AdminLayout>
      <div style={styles.container}>
        {/* --- Header --- */}
        <div style={styles.header}>
          <div>
            <h1 style={styles.title}>Dashboard</h1>
            <p style={styles.subtitle}>Real-time store performance overview.</p>
          </div>
          <button style={styles.reportButton}>
            <FiTrendingUp /> Generate Report
          </button>
        </div>

        {/* --- Stats Grid --- */}
        <div style={styles.statsGrid}>
          {stats.map((stat, index) => (
            <div key={index} style={styles.statCard}>
              <div style={styles.statInfo}>
                <p style={styles.statTitle}>{stat.title}</p>
                <h3 style={styles.statValue}>{stat.value}</h3>
              </div>
              <div style={{ ...styles.iconBox, backgroundColor: stat.bg, color: stat.color }}>
                <stat.icon size={24} />
              </div>
              <div style={styles.statFooter}>
                <span style={{ color: stat.change.startsWith('+') ? '#10b981' : '#ef4444', fontWeight: 'bold' }}>
                  {stat.change}
                </span>
                <span style={styles.statPeriod}> vs last month</span>
              </div>
            </div>
          ))}
        </div>

        {/* --- Table Section --- */}
        <div style={styles.tableCard}>
          <div style={styles.tableHeader}>
            <h3 style={styles.tableTitle}>Recent Transactions</h3>
            <button style={styles.viewAllBtn}>
              View All <FiArrowRight />
            </button>
          </div>
          <div style={{ overflowX: 'auto' }}>
            <table style={styles.table}>
              <thead>
                <tr style={styles.tableHeadRow}>
                  <th style={styles.th}>Order ID</th>
                  <th style={styles.th}>Customer</th>
                  <th style={styles.th}>Product</th>
                  <th style={styles.th}>Amount</th>
                  <th style={styles.th}>Status</th>
                  <th style={styles.th}>Date</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((order, index) => (
                  <tr key={index} style={styles.tableRow}>
                    <td style={{ ...styles.td, fontWeight: 'bold' }}>{order.id}</td>
                    <td style={styles.td}>{order.customer}</td>
                    <td style={styles.td}>{order.product}</td>
                    <td style={{ ...styles.td, fontWeight: '900' }}>{order.amount}</td>
                    <td style={styles.td}>
                      <span style={getStatusStyle(order.status)}>{order.status}</span>
                    </td>
                    <td style={styles.td}>{order.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}

// Helper for Status Tags
const getStatusStyle = (status) => {
  const base = { padding: '4px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: 'bold' };
  if (status === 'Delivered') return { ...base, backgroundColor: '#ecfdf5', color: '#10b981' };
  if (status === 'Shipped') return { ...base, backgroundColor: '#eff6ff', color: '#3b82f6' };
  return { ...base, backgroundColor: '#fffbeb', color: '#f59e0b' };
};

const styles = {
  container: {
    padding: '40px',
    backgroundColor: '#f8fafc',
    minHeight: '100vh',
    fontFamily: 'system-ui, -apple-system, sans-serif'
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '32px'
  },
  title: { fontSize: '32px', fontWeight: '800', margin: 0, color: '#1e293b' },
  subtitle: { color: '#64748b', margin: '4px 0 0 0' },
  reportButton: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '12px 24px',
    backgroundColor: '#0f172a',
    color: 'white',
    border: 'none',
    borderRadius: '12px',
    fontWeight: '600',
    cursor: 'pointer'
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
    gap: '24px',
    marginBottom: '40px'
  },
  statCard: {
    backgroundColor: 'white',
    padding: '24px',
    borderRadius: '20px',
    border: '1px solid #e2e8f0',
    display: 'grid',
    gridTemplateColumns: '1fr auto',
    alignItems: 'center',
    boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)'
  },
  statTitle: { color: '#64748b', fontSize: '14px', fontWeight: '600', margin: '0 0 8px 0' },
  statValue: { fontSize: '28px', fontWeight: '800', margin: 0, color: '#1e293b' },
  iconBox: { padding: '12px', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center' },
  statFooter: { gridColumn: 'span 2', marginTop: '16px', fontSize: '13px' },
  statPeriod: { color: '#94a3b8' },
  tableCard: {
    backgroundColor: 'white',
    borderRadius: '24px',
    border: '1px solid #e2e8f0',
    overflow: 'hidden',
    boxShadow: '0 10px 15px -3px rgba(0,0,0,0.05)'
  },
  tableHeader: { padding: '24px 32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #f1f5f9' },
  tableTitle: { fontSize: '20px', fontWeight: '700', margin: 0 },
  viewAllBtn: { background: 'none', border: 'none', color: '#2563eb', fontWeight: '700', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' },
  table: { width: '100%', borderCollapse: 'collapse' },
  th: { padding: '16px 32px', textAlign: 'left', color: '#94a3b8', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '1px', backgroundColor: '#f8fafc' },
  td: { padding: '20px 32px', borderBottom: '1px solid #f1f5f9', color: '#334155', fontSize: '14px' },
  tableRow: { transition: 'background 0.2s' }
};

export default Dashboard;