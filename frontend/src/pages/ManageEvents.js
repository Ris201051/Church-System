import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import AuthContext from '../AuthContext';

export default function ManageEvents() {
  const [events, setEvents] = useState([]);
  const [name, setName] = useState('');
  const [date, setDate] = useState('');
  const { token } = useContext(AuthContext);

  useEffect(() => {
    const fetchEvents = async () => {
      const config = { headers: { Authorization: `Bearer ${token}` } };
      const res = await axios.get('/api/events', config);
      setEvents(res.data);
    };
    if (token) fetchEvents();
  }, [token]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const config = { headers: { Authorization: `Bearer ${token}` } };
    const res = await axios.post('/api/events', { name, date }, config);
    setEvents([...events, res.data]);
    setName('');
    setDate('');
  };

  return (
    <div>
      <h3>Manage Events</h3>
      <ul>
        {events.map((event) => (
          <li key={event._id}>{event.name} - {new Date(event.date).toLocaleDateString()}</li>
        ))}
      </ul>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Event Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
        />
        <button type="submit">Add Event</button>
      </form>
    </div>
  );
}
