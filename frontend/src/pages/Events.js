import React, {useEffect,useState} from 'react'; import axios from 'axios';
export default function Events(){ const [events,setEvents]=useState([]);
 useEffect(()=>{ axios.get((process.env.REACT_APP_API_URL||'http://localhost:5000/api')+'/events').then(r=>setEvents(r.data)).catch(()=>{}); },[]);
 return (<div><div className="card"><h2>Events</h2><ul>{events.map(e=> <li key={e._id}>{e.title} - {e.location} - {new Date(e.date).toLocaleString()}</li>)}</ul></div></div>); }