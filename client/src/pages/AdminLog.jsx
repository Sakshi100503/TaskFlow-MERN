import React, { useEffect, useState } from "react";
import axios from "axios";

const AdminLog = () => {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    const fetchLogs = async () => {
      const res = await axios.get("http://localhost:5000/api/admin/logs");
      setLogs(res.data);
    };
    fetchLogs();
  }, []);

  const deleteLog = async (id) => {
    await axios.delete(`http://localhost:5000/api/admin/logs/${id}`);
    setLogs(logs.filter((log) => log._id !== id));
  };

  return (
    <div>
      <h2>User Logs</h2>
      <table>
        <thead>
          <tr>
            <th>User</th>
            <th>Role</th>
            <th>Action</th>
            <th>Time</th>
            <th>IP</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {logs.map((log) => (
            <tr key={log._id}>
              <td>{log.username}</td>
              <td>{log.role}</td>
              <td>{log.action}</td>
              <td>{new Date(log.timestamp).toLocaleString()}</td>
              <td>{log.ip}</td>
              <td><button onClick={() => deleteLog(log._id)}>Delete</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminLog;
