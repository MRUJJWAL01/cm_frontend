import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye, RotateCcw } from 'lucide-react';
import api from '../services/api';
import { money, dateTime, errorMessage } from '../utils/format';
import { PageHeader, Badge, ErrorState } from '../components/UI';
import DataTable from '../components/DataTable';

const METHODS = ['CASH', 'UPI', 'CARD', 'WALLET', 'ONLINE'];
const STATUSES = ['PENDING', 'SUCCESS', 'FAILED', 'REFUNDED'];

export default function PaymentsPage() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [method, setMethod] = useState('');
  const [status, setStatus] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const params = {};
      if (method) params.method = method;
      if (status) params.status = status;
      const response = await api.get('/payments', { params });
      setRows(response.data?.data?.payments || []);
    } catch (err) {
      setRows([]);
      setError(errorMessage(err));
    } finally {
      setLoading(false);
    }
  }, [method, status]);

  useEffect(() => { load(); }, [load]);

  const clearFilters = () => {
    setMethod('');
    setStatus('');
  };

  const columns = [
    { key: 'paymentNo', label: 'Payment No', render: row => <strong>{row.paymentNo || '—'}</strong> },
    { key: 'orderNo', label: 'Order No', render: row => row.order?.orderNo || '—' },
    { key: 'amount', label: 'Amount', render: row => <strong>{money(row.amount)}</strong> },
    { key: 'method', label: 'Method', render: row => <Badge>{row.method || '—'}</Badge> },
    { key: 'status', label: 'Status', render: row => <Badge>{row.status || '—'}</Badge> },
    { key: 'transactionId', label: 'Transaction Reference', render: row => row.transactionId || '—' },
    { key: 'paidAt', label: 'Paid At', render: row => row.paidAt ? dateTime(row.paidAt) : '—' },
    { key: 'actions', label: 'Actions', render: row => row.order?.id ? (
      <Link className="btn btn-ghost btn-sm" to={`/orders/${row.order.id}`} aria-label={`View order ${row.order.orderNo || ''}`}>
        <Eye size={15} /> View Order
      </Link>
    ) : '—' }
  ];

  return <>
    <PageHeader
      title="Payments"
      description="Manual Phase-1 payment history recorded by the canteen backend."
    />

    <div className="card table-card">
      <div className="table-toolbar payments-toolbar">
        <div className="table-toolbar-copy">
          <strong>Payment History</strong>
          <span className="muted">{loading ? 'Loading…' : `${rows.length} record${rows.length === 1 ? '' : 's'}`}</span>
        </div>
        <div className="table-filters">
          <label className="filter-field">
            <span className="sr-only">Filter by method</span>
            <select value={method} onChange={event => setMethod(event.target.value)}>
              <option value="">All methods</option>
              {METHODS.map(value => <option key={value} value={value}>{value}</option>)}
            </select>
          </label>
          <label className="filter-field">
            <span className="sr-only">Filter by payment status</span>
            <select value={status} onChange={event => setStatus(event.target.value)}>
              <option value="">All statuses</option>
              {STATUSES.map(value => <option key={value} value={value}>{value}</option>)}
            </select>
          </label>
          {(method || status) && <button type="button" className="btn btn-ghost btn-sm" onClick={clearFilters}>
            <RotateCcw size={15} /> Clear
          </button>}
        </div>
      </div>

      {error
        ? <ErrorState message={error} onRetry={load} />
        : <DataTable columns={columns} rows={rows} loading={loading} emptyTitle="No payments found" />}
    </div>
  </>;
}
