import React, { useState, useEffect } from 'react';
import axios from 'axios';

function App() {
  const [logs, setLogs] = useState([]);
  const [type, setType] = useState('workout');
  const [data, setData] = useState('');

  const userId = 'user123'; // For demo purposes

  const fetchLogs = async () => {
    const res = await axios.get(`http://localhost:3001/logs/${userId}`);
    setLogs(res.data);
  };

  const submitLog = async () => {
    await axios.post('http://localhost:3001/logs', {
      userId,
      type,
      data: { info: data }
    });
    setData('');
    fetchLogs();
  };

  useEffect(() => {
    fetchLogs();
  }, []);

  return (
    <div>
      <h1>Fitness Tracker</h1>
      <select onChange={(e) => setType(e.target.value)} value={type}>
        <option value="workout">Workout</option>
        <option value="sleep">Sleep</option>
        <option value="nutrition">Nutrition</option>
      </select>
      <input value={data} onChange={(e) => setData(e.target.value)} placeholder="Log details" />
      <button onClick={submitLog}>Submit</button>
      <ul>
        {logs.map((log, i) => (
          <li key={i}>{log.date}: [{log.type}] {log.data.info}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;