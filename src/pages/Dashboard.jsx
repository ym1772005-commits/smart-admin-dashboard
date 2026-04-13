import StatCard from "../components/StatCard";
import { salesData } from "../data/mockData";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  BarChart,
  Bar,
} from "recharts";

function Dashboard({ products, users }) {
  const totalOrders = 1480;
  const revenue = 12450;
  const topCategory = "Strength Equipment";
  const activeCustomers = 920;

  return (
    <section className="page">
      <div className="products-hero">
        <div>
          <h1>Fitness Store Dashboard</h1>
          <p>Track gym products, customer activity, and monthly performance.</p>
        </div>
        <div className="products-summary">
          <span>{products.length} Products</span>
        </div>
      </div>

      <div className="stats-grid">
        <StatCard title="Total Orders" value={totalOrders} subtitle="+18% this month" />
        <StatCard title="Revenue" value={`$${revenue}`} subtitle="Strong monthly growth" />
        <StatCard title="Active Customers" value={activeCustomers} subtitle="+12 new today" />
        <StatCard title="Top Category" value={topCategory} subtitle="Best performing section" />
      </div>

      <div className="charts-grid">
        <div className="chart-card">
          <h3>Monthly Sales Performance</h3>
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={salesData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="sales" stroke="#2563eb" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <h3>Customer Growth</h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={salesData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="users" fill="#22c55e" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="charts-grid">
        <div className="recent-card">
          <h3>Recent Activity</h3>
          <ul>
            <li>New order placed for Olympic Barbell</li>
            <li>Workout Bench inventory updated</li>
            <li>New customer registered today</li>
            <li>Resistance Bands added to featured products</li>
          </ul>
        </div>

        <div className="recent-card">
          <h3>Store Highlights</h3>
          <ul>
            <li>Best seller: Adjustable Dumbbells</li>
            <li>Highest demand category: Home Gym Essentials</li>
            <li>Low stock alert on Kettlebell section</li>
            <li>Customer engagement increased this week</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

export default Dashboard;