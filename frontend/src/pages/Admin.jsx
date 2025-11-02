import React, { useEffect, useState } from "react";
import axios from "axios";

export default function Admin() {
  const [users, setUsers] = useState([]);
  const [tickets, setTickets] = useState([]);

  useEffect(() => {
    axios.get("/api/admin/users").then(res => setUsers(res.data));
    axios.get("/api/admin/tickets").then(res => setTickets(res.data));
  }, []);

  return (
    <div>
      <h1>Admin Dashboard</h1>

      <section className="card">
        <h2>Registered Users</h2>
        {users.length ? (
          <table border="1" cellPadding="8" width="100%">
            <thead>
              <tr>
                <th>Name</th><th>Email</th>
              </tr>
            </thead>
            <tbody>
              {users.map(u => (
                <tr key={u._id}>
                  <td>{u.name}</td>
                  <td>{u.email}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p>No users found</p>
        )}
      </section>

      <section className="card">
        <h2>Booked Tickets</h2>
        {tickets.length ? (
          <table border="1" cellPadding="8" width="100%">
            <thead>
              <tr>
                <th>Name</th><th>Email</th><th>Date</th><th>Qty</th>
              </tr>
            </thead>
            <tbody>
              {tickets.map(t => (
                <tr key={t._id}>
                  <td>{t.name}</td>
                  <td>{t.email}</td>
                  <td>{t.date}</td>
                  <td>{t.tickets}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p>No tickets found</p>
        )}
      </section>
    </div>
  );
}
