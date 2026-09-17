import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { RefreshCw, Save } from 'lucide-react';
import api from '../services/api';
import { ErrorState, Loading, PageHeader } from '../components/UI';
import { errorMessage, money } from '../utils/format';
import { useToast } from '../context/ToastContext';

const today = () => new Date().toISOString().slice(0, 10);
const number = (value) => Number(value || 0);

export default function ConsumptionPage() {
  const { push } = useToast();
  const locks = useRef(new Set());
  const [date, setDate] = useState(today());
  const [labels, setLabels] = useState({ A: 'A', B: 'B', C: 'C' });
  const [items, setItems] = useState([]);
  const [rows, setRows] = useState({});
  const [savingIds, setSavingIds] = useState(() => new Set());
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [ratesResponse, consumptionResponse, labelsResponse] = await Promise.all([
        api.get('/consumption/rates'),
        api.get('/consumption', { params: { date } }),
        api.get('/consumption/bucket-labels'),
      ]);
      const savedRows = consumptionResponse.data?.data?.items || [];
      const bucketLabels = labelsResponse.data?.data?.buckets || [];
      setLabels({ A: 'A', B: 'B', C: 'C', ...Object.fromEntries(bucketLabels.map((bucket) => [bucket.code, bucket.label])) });
      setItems(ratesResponse.data?.data?.items || []);
      setRows(Object.fromEntries(savedRows.map((row) => [row.ingredientId, {
        aQty: row.aQty, bQty: row.bQty, cQty: row.cQty, rate: row.rate, notes: row.notes || '',
      }])));
    } catch (requestError) {
      setError(errorMessage(requestError));
    } finally {
      setLoading(false);
    }
  }, [date]);

  useEffect(() => { load(); }, [load]);

  const edit = (id, field, value) => setRows((current) => ({ ...current, [id]: { ...(current[id] || {}), [field]: value } }));

  const save = async (item) => {
    if (locks.current.has(item.id)) return;
    locks.current.add(item.id);
    setSavingIds((current) => new Set(current).add(item.id));
    const row = rows[item.id] || {};
    try {
      await api.post('/consumption', { date, item: item.id, aQty: number(row.aQty), bQty: number(row.bQty), cQty: number(row.cQty), rate: number(row.rate ?? item.rate), notes: row.notes || '' });
      push(`${item.name} consumption saved`, 'success');
      await load();
    } catch (requestError) {
      push(errorMessage(requestError), 'error');
    } finally {
      locks.current.delete(item.id);
      setSavingIds((current) => { const next = new Set(current); next.delete(item.id); return next; });
    }
  };

  const totals = useMemo(() => items.reduce((summary, item) => {
    const row = rows[item.id] || {};
    const quantity = number(row.aQty) + number(row.bQty) + number(row.cQty);
    return { quantity: summary.quantity + quantity, amount: summary.amount + (quantity * number(row.rate ?? item.rate)) };
  }, { quantity: 0, amount: 0 }), [items, rows]);

  if (loading && !items.length) return <Loading label="Loading consumption register…" />;

  return <>
    <PageHeader title="Daily Consumption" description="Record usage by configurable buckets. Kitchen Stock is reduced once by the combined quantity." actions={<div className="consumption-header-actions"><label className="date-filter">Consumption date<input type="date" value={date} onChange={(event) => setDate(event.target.value)} /></label><button type="button" className="btn" onClick={load} disabled={loading}><RefreshCw size={16} />Refresh</button></div>} />
    <section className="consumption-summary" aria-label="Consumption totals"><div><span>Items in register</span><strong>{items.length}</strong></div><div><span>Total quantity</span><strong>{totals.quantity.toLocaleString('en-IN', { maximumFractionDigits: 3 })}</strong></div><div><span>Total consumption value</span><strong>{money(totals.amount)}</strong></div></section>
    <section className="card table-card consumption-card">
      <div className="card-head consumption-card-head"><div><span className="section-kicker">Kitchen stock</span><h2>Consumption register</h2><p>Enter quantities only where consumption occurred, then save the individual item.</p></div></div>
      {error ? <ErrorState message={error} onRetry={load} /> : <div className="table-shell consumption-table-shell" tabIndex="0" aria-label="Daily consumption register. Scroll horizontally to view all columns.">
        <table className="consumption-table"><thead><tr><th scope="col">Item</th><th scope="col">Rate</th><th scope="col">{labels.A} qty</th><th scope="col">{labels.A} amount</th><th scope="col">{labels.B} qty</th><th scope="col">{labels.B} amount</th><th scope="col">{labels.C} qty</th><th scope="col">{labels.C} amount</th><th scope="col">Total qty</th><th scope="col">Total amount</th><th scope="col"><span className="sr-only">Actions</span></th></tr></thead>
          <tbody>{items.map((item) => {
            const row = rows[item.id] || {};
            const rate = number(row.rate ?? item.rate);
            const quantities = { a: number(row.aQty), b: number(row.bQty), c: number(row.cQty) };
            const totalQuantity = quantities.a + quantities.b + quantities.c;
            const input = (field, label) => <input aria-label={`${item.name} ${label}`} className="cell-input" type="number" min="0" step="0.001" value={row[field] ?? ''} placeholder="0" onChange={(event) => edit(item.id, field, event.target.value)} />;
            return <tr key={item.id}><td className="consumption-item"><strong>{item.name}</strong><small>{item.unit}</small></td><td><input aria-label={`${item.name} rate`} className="cell-input rate-input" type="number" min="0" step="0.01" value={row.rate ?? item.rate ?? ''} onChange={(event) => edit(item.id, 'rate', event.target.value)} /></td><td>{input('aQty', `${labels.A} quantity`)}</td><td>{money(quantities.a * rate)}</td><td>{input('bQty', `${labels.B} quantity`)}</td><td>{money(quantities.b * rate)}</td><td>{input('cQty', `${labels.C} quantity`)}</td><td>{money(quantities.c * rate)}</td><td><strong>{totalQuantity.toLocaleString('en-IN', { maximumFractionDigits: 3 })}</strong></td><td><strong>{money(totalQuantity * rate)}</strong></td><td><button type="button" className="btn btn-primary consumption-save" disabled={savingIds.has(item.id)} onClick={() => save(item)}><Save size={15} />{savingIds.has(item.id) ? 'Saving…' : 'Save'}</button></td></tr>;
          })}</tbody>
          <tfoot><tr><th colSpan="8">Daily total</th><th>{totals.quantity.toLocaleString('en-IN', { maximumFractionDigits: 3 })}</th><th>{money(totals.amount)}</th><th /></tr></tfoot>
        </table>
      </div>}
    </section>
  </>;
}
