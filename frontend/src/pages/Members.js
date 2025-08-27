import React, {useEffect,useState} from 'react'; import axios from 'axios';
export default function Members(){ const [members,setMembers]=useState([]);
 useEffect(()=>{ axios.get((process.env.REACT_APP_API_URL||'http://localhost:5000/api')+'/members').then(r=>setMembers(r.data)).catch(()=>{}); },[]);
 return (<div><div className="card"><h2>Members</h2><ul>{members.map(m=> <li key={m._id}>{m.name} - {m.role}</li>)}</ul></div></div>); }