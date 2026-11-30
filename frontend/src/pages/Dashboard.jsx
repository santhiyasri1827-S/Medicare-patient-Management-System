import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { fetchSummary } from '../redux/slices/billingSlice';
import { Users, Receipt, Wallet, Clock, ArrowUpRight } from 'lucide-react';

const money=n=>new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:2}).format(Number(n||0));
export default function Dashboard(){
  const dispatch=useDispatch(); const {summary}=useSelector(s=>s.billing);
  useEffect(()=>{dispatch(fetchSummary())},[dispatch]);
  const cards=[
    {label:'Total patients',value:summary?.totalPatients??'—',icon:Users,tone:'blue'},
    {label:'Total bills',value:summary?.totalBills??'—',icon:Receipt,tone:'purple'},
    {label:'Amount collected',value:money(summary?.totalPaid),icon:Wallet,tone:'green'},
    {label:'Pending amount',value:money(summary?.totalPending),icon:Clock,tone:'orange'}
  ];
  return <><div className="page-heading"><div><span className="eyebrow">OVERVIEW</span><h1>Dashboard</h1><p>Here is what's happening in your clinic today.</p></div><Link className="primary link-button" to="/patients">Add patient <ArrowUpRight size={16}/></Link></div>
    <div className="stats-grid">{cards.map(c=><div className="stat-card" key={c.label}><div className={`stat-icon ${c.tone}`}><c.icon size={20}/></div><span>{c.label}</span><strong>{c.value}</strong></div>)}</div>
    <div className="content-grid"><section className="panel"><div className="panel-head"><div><h3>Recently added patients</h3><p>Latest patient records</p></div><Link to="/patients">View all</Link></div>
      {summary?.recentPatients?.length?<div className="recent-list">{summary.recentPatients.map(p=><div className="recent-row" key={p.id}><div className="avatar">{p.name?.[0]}</div><div className="recent-name"><b>{p.name}</b><small>{p.gender} · {p.age} years</small></div><small>{new Date(p.createdAt).toLocaleDateString()}</small></div>)}</div>:<div className="empty-state">No patients yet. Add your first patient to get started.</div>}
    </section><section className="panel quick-panel"><h3>Quick actions</h3><p>Common tasks for your clinic.</p><Link to="/patients" className="quick-link"><Users/> Manage patients <ArrowUpRight/></Link><Link to="/billing" className="quick-link"><Receipt/> Create a bill <ArrowUpRight/></Link></section></div>
  </>;
}
