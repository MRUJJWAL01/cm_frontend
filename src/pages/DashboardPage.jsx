import { createElement, useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { IndianRupee, AlertTriangle, ArrowRight, Boxes, Building2, ShoppingCart, NotebookTabs, WalletCards, FileSignature, History } from 'lucide-react';
import api from '../services/api';
import { money, errorMessage, formatDate } from '../utils/format';
import { PageHeader, ErrorState, Loading, Badge } from '../components/UI';
import { useCanteen } from '../context/CanteenContext';

const reportLink = (date, tab) => `/reports?from=${encodeURIComponent(date)}&to=${encodeURIComponent(date)}&tab=${encodeURIComponent(tab)}`;

export default function DashboardPage() {
  const { ready: canteenReady, activeCanteenId } = useCanteen();
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const load = useCallback(async () => {
    if (!activeCanteenId) return;
    setError('');
    try { setData((await api.get('/reports/dashboard')).data.data); } catch (requestError) { setError(errorMessage(requestError)); }
  }, [activeCanteenId]);
  useEffect(() => { setData(null); if (canteenReady && activeCanteenId) load(); }, [canteenReady, activeCanteenId, load]);
  if (!canteenReady) return <Loading label="Loading canteen…" />;
  if (!activeCanteenId) return <ErrorState message="No active canteen is available for this account." />;
  if (error) return <ErrorState message={error} onRetry={load} />;
  if (!data) return <Loading />;

  const summary = data.summary || {};
  const reportDate = data.today;
  const metrics = [
    { label: "Today's Sales", value: money(summary.todaySales), icon: IndianRupee, to: reportLink(reportDate, 'Daily Sales'), detail: 'View sales breakdown' },
    { label: 'Cash Sales', value: money(summary.cashSales), icon: IndianRupee, to: reportLink(reportDate, 'Daily Sales'), detail: 'View cash sales' },
    { label: 'Bill to Company', value: money(summary.billToCompanySales), icon: Building2, to: reportLink(reportDate, 'Daily Sales'), detail: 'View company billing' },
    { label: "Today's Expenses", value: money(summary.todayExpenses), icon: WalletCards, to: reportLink(reportDate, 'Daily Expenses'), detail: 'View expense entries' },
    { label: "Today's Purchases", value: money(summary.todayPurchases), icon: ShoppingCart, to: reportLink(reportDate, 'Purchases'), detail: 'View purchase receipts' },
    { label: 'Consumption Cost', value: money(summary.todayConsumptionCost), icon: NotebookTabs, to: reportLink(reportDate, 'Daily Consumption'), detail: 'View consumption details' },
    { label: 'Stock Items', value: summary.currentStockItems || 0, icon: Boxes, to: `/kitchen-stock?date=${encodeURIComponent(reportDate)}`, detail: 'View kitchen stock' },
    { label: 'Low Stock', value: summary.lowStock || 0, icon: AlertTriangle, to: `/kitchen-stock?date=${encodeURIComponent(reportDate)}`, detail: 'Review stock levels' },
  ];
  const contract = data.contract;

  return <>
    <PageHeader title="Dashboard" description={`${data.canteen?.name || 'Current canteen'} · ${reportDate}`} actions={<Link className="btn btn-primary" to="/daily-sales">Enter Sales <ArrowRight size={16} /></Link>} />
    <div className="metrics-grid">{metrics.map((metric) => <Metric key={metric.label} {...metric} />)}</div>
    <div className="two-column dashboard-grid">
      <section className="card"><div className="card-head"><span className="section-kicker">Contract</span><h2>Current contract</h2></div>{contract ? <div className="summary-list"><div><span>{contract.contractNumber}</span><strong><Badge>{contract.status}</Badge></strong></div><div><span>Ends</span><strong>{formatDate(contract.endDate)}</strong></div><div><span>Days remaining</span><strong>{contract.daysRemaining}</strong></div>{Number(contract.daysRemaining) <= 30 && <div className="inline-alert"><AlertTriangle size={16} />Contract expiry is approaching. Operations remain available.</div>}<Link className="text-link" to="/contracts">View contract details <ArrowRight size={15} /></Link></div> : <div className="dashboard-empty"><FileSignature size={24} /><span>No active contract.</span><Link className="text-link" to="/contracts">Open contracts <ArrowRight size={15} /></Link></div>}</section>
      <section className="card"><div className="card-head"><span className="section-kicker">Activity</span><h2>Recent operational activity</h2></div>{(data.recentActivity || []).length ? <div className="dashboard-list">{data.recentActivity.map((activity, index) => <div className="dashboard-list-row" key={`${activity.createdAt}-${index}`}><div><strong>{String(activity.entityType || 'Record').replaceAll('_', ' ')}</strong><span>{activity.action}{activity.createdByName ? ` · ${activity.createdByName}` : ''}</span></div><small>{formatDate(activity.createdAt)}</small></div>)}</div> : <div className="dashboard-empty"><History size={24} /><span>No recent operational activity.</span></div>}<Link className="text-link" to={reportLink(reportDate, 'Daily Closing')}>Open daily operational details <ArrowRight size={15} /></Link></section>
    </div>
    <section className="card section-space"><div className="card-head"><span className="section-kicker">Stock</span><h2>Kitchen stock health</h2></div><div className="summary-list"><div><span>Logical Stock Items</span><strong>{summary.currentStockItems || 0}</strong></div><div><span>Low Stock</span><strong>{summary.lowStock || 0}</strong></div><div><span>Estimated Stock Value</span><strong>{money(summary.stockValue)}</strong></div></div><Link className="text-link" to={`/kitchen-stock?date=${encodeURIComponent(reportDate)}`}>Open Kitchen Stock <ArrowRight size={15} /></Link></section>
  </>;
}

function Metric({ label, value, icon, to, detail }) {
  return <Link className="card metric-card metric-card-link" to={to} aria-label={`${label}: ${value}. ${detail}`}><div className="metric-head"><span>{label}</span>{createElement(icon, { size: 19, 'aria-hidden': true })}</div><strong className="metric-value">{value}</strong><span className="metric-link-copy">{detail}<ArrowRight size={14} aria-hidden="true" /></span></Link>;
}
