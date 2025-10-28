import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const TicketManagement = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [tickets, setTickets] = useState([]);
  const [form, setForm] = useState({
    title: "",
    description: "",
    status: "open",
  });
  const [editingId, setEditingId] = useState(null);

  // Fetch active user
  useEffect(() => {
    const activeUser = JSON.parse(localStorage.getItem("activeUser"));
    if (!activeUser) {
      navigate("/auth/login");
    } else {
      setUser(activeUser);
    }

    const storedTickets = JSON.parse(localStorage.getItem("tickets")) || [];
    setTickets(storedTickets);
  }, [navigate]);

  // Handle input change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Save tickets to localStorage
  const saveTickets = (updated) => {
    setTickets(updated);
    localStorage.setItem("tickets", JSON.stringify(updated));
  };

  // Create / Update ticket
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title || !form.description) {
      toast.error("Please fill in all fields!");
      return;
    }

    if (editingId) {
      const updated = tickets.map((t) =>
        t.id === editingId ? { ...t, ...form } : t
      );
      saveTickets(updated);
      toast.success("Ticket updated successfully!");
      setEditingId(null);
    } else {
      const newTicket = {
        id: Date.now(),
        title: form.title,
        description: form.description,
        status: form.status,
        createdBy: user?.email,
        createdAt: new Date().toISOString(),
      };
      saveTickets([...tickets, newTicket]);
      toast.success("New ticket created!");
    }

    setForm({ title: "", description: "", status: "open" });
  };

  // Edit a ticket
  const handleEdit = (id) => {
    const ticket = tickets.find((t) => t.id === id);
    setForm(ticket);
    setEditingId(id);
  };

  // Delete a ticket
  const handleDelete = (id) => {
    const filtered = tickets.filter((t) => t.id !== id);
    saveTickets(filtered);
    toast.info("Ticket deleted.");
  };

  // Cycle status: open → in_progress → closed → open
  const cycleStatus = (id) => {
    const updated = tickets.map((t) => {
      if (t.id === id) {
        let newStatus;
        if (t.status === "open") newStatus = "in_progress";
        else if (t.status === "in_progress") newStatus = "closed";
        else newStatus = "open";
        return { ...t, status: newStatus };
      }
      return t;
    });
    saveTickets(updated);
    toast.success("Status updated!");
  };

  const handleLogout = () => {
    localStorage.removeItem("activeUser");
    toast.info("Logged out.");
    setTimeout(() => navigate("/auth/login"), 1000);
  };

  return (
    <div className="min-h-screen mt-18 bg-gray-50">
      {/* Header */}
      <header className="">
        <div className="max-w-[1440px] mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-blue-600">Ticket Manager</h1>
          <button
            onClick={handleLogout}
            className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
          >
            Logout
          </button>
        </div>
      </header>

      {/* Main Section */}
      <main className="flex-grow flex justify-center px-6 py-10">
        <div className="max-w-[1440px] w-full mx-auto">
          <h2 className="text-3xl font-bold text-gray-800 mb-8">
            Manage Tickets 🎫
          </h2>

          {/* Form Section */}
          <form
            onSubmit={handleSubmit}
            className="bg-white p-6 rounded-2xl shadow-md border border-gray-100 mb-10"
          >
            <h3 className="text-xl font-semibold mb-4">
              {editingId ? "Edit Ticket" : "Create New Ticket"}
            </h3>
            <div className="grid md:grid-cols-3 gap-4">
              <input
                type="text"
                name="title"
                placeholder="Ticket Title"
                value={form.title}
                onChange={handleChange}
                className="border px-3 py-2 rounded-lg focus:outline-blue-500"
              />
              <select
                name="status"
                value={form.status}
                onChange={handleChange}
                className="border px-3 py-2 rounded-lg focus:outline-blue-500"
              >
                <option value="open">Open</option>
                <option value="in_progress">In Progress</option>
                <option value="closed">Closed</option>
              </select>
              <button
                type="submit"
                className="bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
              >
                {editingId ? "Update Ticket" : "Add Ticket"}
              </button>
            </div>
            <textarea
              name="description"
              rows="3"
              placeholder="Ticket Description"
              value={form.description}
              onChange={handleChange}
              className="border w-full mt-4 px-3 py-2 rounded-lg focus:outline-blue-500"
            />
          </form>

          {/* Tickets Table */}
          {tickets.length === 0 ? (
            <p className="text-gray-500 text-center italic">
              No tickets available. Create one above.
            </p>
          ) : (
            <div className="overflow-x-auto bg-white rounded-2xl shadow-md border border-gray-100">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-100 text-gray-600 text-sm uppercase">
                    <th className="p-4">Title</th>
                    <th className="p-4">Description</th>
                    <th className="p-4">Status</th>
                    <th className="p-4">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {tickets.map((t) => (
                    <tr
                      key={t.id}
                      className="border-b hover:bg-gray-50 transition"
                    >
                      <td className="p-4 font-medium">{t.title}</td>
                      <td className="p-4 text-sm text-gray-700">
                        {t.description}
                      </td>
                      <td className="p-4">
                        <span
                          className={`px-3 py-1 text-xs font-semibold rounded-full ${
                            t.status === "open"
                              ? "bg-yellow-100 text-yellow-700"
                              : t.status === "in_progress"
                              ? "bg-blue-100 text-blue-700"
                              : "bg-green-100 text-green-700"
                          }`}
                        >
                          {t.status.replace("_", " ")}
                        </span>
                      </td>
                      <td className="p-4 flex flex-wrap gap-3">
                        <button
                          onClick={() => cycleStatus(t.id)}
                          className="text-sm bg-blue-100 text-blue-700 px-3 py-1 rounded-lg hover:bg-blue-200 transition"
                        >
                          Next Status
                        </button>
                        <button
                          onClick={() => handleEdit(t.id)}
                          className="text-sm bg-yellow-100 text-yellow-700 px-3 py-1 rounded-lg hover:bg-yellow-200 transition"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(t.id)}
                          className="text-sm bg-red-100 text-red-700 px-3 py-1 rounded-lg hover:bg-red-200 transition"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>

      <ToastContainer position="top-center" autoClose={1500} />
    </div>
  );
};

export default TicketManagement;
