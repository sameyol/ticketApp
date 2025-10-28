import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";

const Dashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [tickets, setTickets] = useState([]);

  useEffect(() => {
    const activeUser = JSON.parse(localStorage.getItem("activeUser"));
    if (!activeUser) {
      navigate("/auth/login");
      return;
    }
    setUser(activeUser);

    const storedTickets = JSON.parse(localStorage.getItem("tickets")) || [];
    setTickets(storedTickets);

    // Listen for changes in localStorage
    const handleStorageChange = () => {
      const updatedTickets = JSON.parse(localStorage.getItem("tickets")) || [];
      setTickets(updatedTickets);
    };
    window.addEventListener("storage", handleStorageChange);

    return () => window.removeEventListener("storage", handleStorageChange);
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("ticketapp_session");
    window.location.href = "/auth/login";
  };

  const totalTickets = tickets.length;
  const openTickets = tickets.filter((t) => t.status === "open").length;
  const inProgressTickets = tickets.filter(
    (t) => t.status === "in_progress"
  ).length;
  const closedTickets = tickets.filter((t) => t.status === "closed").length;

  // Pie chart data
  const chartData = [
    { name: "Open", value: openTickets },
    { name: "In Progress", value: inProgressTickets },
    { name: "Closed", value: closedTickets },
  ];
  const COLORS = ["#facc15", "#fb923c", "#22c55e"];

  // Bar chart data (tickets created per month)
  const ticketsByMonth = tickets.reduce((acc, ticket) => {
    const date = new Date(ticket.createdAt || Date.now());
    const month = date.toLocaleString("default", { month: "short" });
    acc[month] = (acc[month] || 0) + 1;
    return acc;
  }, {});
  const barData = Object.keys(ticketsByMonth).map((month) => ({
    month,
    tickets: ticketsByMonth[month],
  }));

  return (
    <div className="max-w-[1440px] mt-16 mx-auto px-4 py-12 min-h-screen bg-gray-50">
      {/* Header */}
      <div className="flex justify-between items-center mb-10">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">
            Hello, {user?.fullName || "User"} 👋
          </h1>
          <p className="text-gray-600 text-sm mt-1">
            Welcome to your dashboard. Here’s an overview of your tickets.
          </p>
        </div>
        <button
          onClick={handleLogout}
          className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-lg shadow-md transition"
        >
          Logout
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid md:grid-cols-4 gap-6 mb-10">
        <div className="bg-white p-6 rounded-2xl shadow-lg text-center">
          <h2 className="text-xl font-semibold text-gray-700">Total Tickets</h2>
          <p className="text-4xl font-bold text-blue-600 mt-3">
            {totalTickets}
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-lg text-center">
          <h2 className="text-xl font-semibold text-gray-700">Open</h2>
          <p className="text-4xl font-bold text-yellow-500 mt-3">
            {openTickets}
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-lg text-center">
          <h2 className="text-xl font-semibold text-gray-700">In Progress</h2>
          <p className="text-4xl font-bold text-orange-500 mt-3">
            {inProgressTickets}
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-lg text-center">
          <h2 className="text-xl font-semibold text-gray-700">Resolved</h2>
          <p className="text-4xl font-bold text-green-600 mt-3">
            {closedTickets}
          </p>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid md:grid-cols-2 gap-10 mb-10">
        {/* Pie Chart */}
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h3 className="text-2xl font-semibold text-gray-800 mb-6 text-center">
            Ticket Status Distribution
          </h3>
          <div className="h-80 w-full flex justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  outerRadius={130}
                  dataKey="value"
                  label={({ name, value }) => `${name}: ${value}`}
                >
                  {chartData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip />
                <Legend verticalAlign="bottom" height={36} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Bar Chart */}
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h3 className="text-2xl font-semibold text-gray-800 mb-6 text-center">
            Tickets Created by Month
          </h3>
          <div className="h-80 w-full flex justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="tickets" fill="#3b82f6" name="Tickets" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="text-center">
        <Link
          to="/tickets"
          className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl text-lg font-medium shadow-lg transition"
        >
          Go to Ticket Management
        </Link>
      </div>
    </div>
  );
};

export default Dashboard;
