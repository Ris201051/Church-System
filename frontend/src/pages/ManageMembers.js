import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import AuthContext from '../AuthContext';

export default function ManageMembers() {
  const [members, setMembers] = useState([]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const { token } = useContext(AuthContext);

  useEffect(() => {
    const fetchMembers = async () => {
      const config = { headers: { Authorization: `Bearer ${token}` } };
      const res = await axios.get('/api/members', config);
      setMembers(res.data);
    };
    if (token) fetchMembers();
  }, [token]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const config = { headers: { Authorization: `Bearer ${token}` } };
    const res = await axios.post('/api/members', { name, email }, config);
    setMembers([...members, res.data]);
    setName('');
    setEmail('');
  };

  return (
    <div>
      <h3>Manage Members</h3>
      <ul>
        {members.map((member) => (
          <li key={member._id}>{member.name} ({member.email})</li>
        ))}
      </ul>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <button type="submit">Add Member</button>
      </form>
    </div>
  );
}
