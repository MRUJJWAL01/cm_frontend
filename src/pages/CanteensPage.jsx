import {AdminForm, Field} from '../components/AdminForm';
import {normalizeForm,apiFieldErrors} from '../utils/adminValidation';
import {useNavigate,useLocation} from 'react-router-dom';
import {readDraft,saveDraft,clearDraft} from '../utils/canteenDraft';
import { useCallback, useEffect, useRef, useState } from "react";
import { Edit3, Plus, RefreshCw } from "lucide-react";
import DataTable from "../components/DataTable";
import { Badge, ErrorState, Modal, PageHeader } from "../components/UI";
import { canteensApi } from "../services/domainApi";
import { useToast } from "../context/ToastContext";
import { useAuth } from "../context/AuthContext";
import { isAdmin } from "../utils/access";
import { idOf } from "../utils/format";
import { useSubmissionLock } from "../utils/submission";
const empty = {
  name: "",
  siteName: "",
  address: "",
  pincode: "",
  city: "",
  state: "",
  status: "ACTIVE",
  managerUserId: "",
};
const msg = (e) =>
  e?.response?.data?.message ||
  e?.response?.data?.errors?.map?.((x) => x.msg).join(", ") ||
  e?.message ||
  "Request failed";
export default function CanteensPage() {
  const [serverErrors,setServerErrors]=useState({});
  const runOnce = useSubmissionLock();
  const navigate=useNavigate(), location=useLocation(), pinRequest=useRef(0);
  const logs=console;
  const { user } = useAuth(),
    canManage = isAdmin(user),
    push = useToast();
  const [rows, setRows] = useState([]),
    [users, setUsers] = useState([]),
    [loading, setLoading] = useState(true),
    [error, setError] = useState(""),
    [open, setOpen] = useState(false),
    [editing, setEditing] = useState(null),
    [form, setForm] = useState(empty),
    [saving, setSaving] = useState(false);
  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const [c, u] = await Promise.all([
        canteensApi.list(),
        canManage
          ? canteensApi.eligibleUsers()
          : Promise.resolve({ data: { data: { users: [] } } }),
      ]);
      setRows(c.data.data.canteens || []);
      setUsers(u.data.data.users || []);
    } catch (e) {
      setError(msg(e));
    } finally {
      setLoading(false);
    }
  }, [canManage]);
  useEffect(() => {
    load();
  }, [load]);
  useEffect(()=>{
    if(new URLSearchParams(location.search).get('resumeCanteen')==='1' && user?.id){
      const draft=readDraft(user.id);
      if(draft){setForm({...empty,...draft});setEditing(null);setOpen(true)}
      navigate('/canteens',{replace:true});
    }
  },[location.search,user?.id,navigate]);
  useEffect(()=>{if(open&&!editing&&user?.id)saveDraft(user.id,form)},[open,editing,user?.id,form]);
  const createManager=()=>{
    if(!saveDraft(user.id,form)){push('Unable to preserve the draft. Please enable session storage.','error');return}
    navigate('/managers?createManager=1&returnTo=canteen');
  };
  const start = (r = null) => {
    pinRequest.current++;
    setServerErrors({});
    setEditing(r);
    setForm(
      r
        ? {
            ...empty,
            name: r.name || "",
            siteName: r.siteName || r.location || "",
            address: r.address || "",
            pincode: r.pincode || "",
            city: r.city || "",
            state: r.state || "",
            status: r.status || "ACTIVE",
            managerUserId: r.managerUserId || "",
          }
        : { ...empty, ...readDraft(user?.id) },
    );
    setOpen(true);
  };
  const lookupPin = async (value) => {
    const request=++pinRequest.current;
    const pin = String(value || "")
      .replace(/\D/g, "")
      .slice(0, 6);
    setForm((v) => ({ ...v, pincode: pin }));
    if (!/^[1-9]\d{5}$/.test(pin)) return;
    const previousCity=form.city, previousState=form.state;
    try {
      const r = await canteensApi.lookupPincode(pin),
        x = r.data?.data || {};
      if(request!==pinRequest.current)return;
      setForm(v=>v.pincode!==pin?v:{...v,city:v.city===previousCity?(x.city||v.city):v.city,state:v.state===previousState?(x.state||v.state):v.state});
      logs.info('Pincode lookup completed');
    } catch {
      if(request!==pinRequest.current)return;
      logs.error("Pincode lookup failed");
      push("Pincode lookup unavailable. Enter city and state manually.", "warning");
    }
  };
  const submit = async (e) => {
    e.preventDefault();
    await runOnce(async () => {
      const logs = console;
      setServerErrors({});
      setSaving(true);
      try {
        const payload = {
          ...normalizeForm(form),
          companyName: "Krishna Facility",
          location: form.siteName.trim(),
        };
        let response;
        if (editing) {
          delete payload.managerName;
          delete payload.managerMobile;
          delete payload.managerEmail;
          response = await canteensApi.update(idOf(editing), payload);
        } else response = await canteensApi.create(payload);
        const delivery = response.data?.data?.onboardingEmail;
        if (delivery?.sent === false && !delivery.skipped) {
          logs.error("Canteen onboarding email failed", {
            message: delivery.message,
          });
          push(
            "Canteen created, but email failed: " +
              (delivery.message || "Contact your administrator."),
            "warning",
          );
        } else {
          logs.info("Canteen saved", { emailSent: delivery?.sent });
          push(
            response.data?.message ||
              (editing ? "Canteen updated" : "Canteen created"),
            "success",
          );
        }
        if(!editing)clearDraft(user.id);
        pinRequest.current++;
        setOpen(false);
        await load();
      } catch (e) {
        setServerErrors(apiFieldErrors(e,"canteen"));
        logs.error("Canteen save failed", { message: msg(e) });
        push(msg(e), "error");
      } finally {
        setSaving(false);
      }
    });
  };
  const cols = [
    { key: "code", label: "Code" },
    { key: "name", label: "Canteen" },
    {
      key: "site",
      label: "Site / Location",
      render: (r) => (
        <>
          <strong>{r.siteName || r.location || "—"}</strong>
          <div className="muted-note">
            {r.address || [r.city, r.state].filter(Boolean).join(", ") || "—"}
          </div>
        </>
      ),
    },
    {
      key: "manager",
      label: "Manager",
      render: (r) => r.manager?.name || r.contactPerson || "—",
    },
    {
      key: "status",
      label: "Status",
      render: (r) => <Badge>{r.status}</Badge>,
    },
    {
      key: "actions",
      label: "Actions",
      render: (r) =>
        canManage ? (
          <button
            className="icon-btn"
            onClick={() => start(r)}
            aria-label="Edit canteen"
          >
            <Edit3 size={16} />
          </button>
        ) : (
          "—"
        ),
    },
  ];
  return (
    <>
      <PageHeader
        title="Canteens"
        actions={
          <>
            <button className="btn" onClick={load}>
              <RefreshCw size={16} />
              Refresh
            </button>
            {canManage && (
              <button className="btn btn-primary" onClick={() => start()}>
                <Plus size={16} />
                Add Canteen
              </button>
            )}
          </>
        }
      />
      <section className="panel">
        {error ? (
          <ErrorState message={error} onRetry={load} />
        ) : (
          <DataTable
            columns={cols}
            rows={rows}
            loading={loading}
            emptyTitle="No canteens found"
          />
        )}
      </section>
      {open && (
        <Modal
          title={editing ? "Edit Canteen" : "Add Canteen"}
          onClose={() => !saving && setOpen(false)}
          footer={
            <>
              <button
                className="btn"
                onClick={() => setOpen(false)}
                disabled={saving}
              >
                Cancel
              </button>
              <button
                className="btn btn-primary"
                form="canteen-form"
                disabled={saving || loading}
              >
                {saving ? "Saving…" : "Save Canteen"}
              </button>
            </>
          }
        >
          <AdminForm serverErrors={serverErrors} onChange={()=>setServerErrors({})} kind="canteen" values={form} id="canteen-form" className="form-grid" onSubmit={submit}>
            <Field label="Canteen name">
              <input
                required
                minLength="2"
                maxLength="120"
                name="name" value={form.name}
               
                onChange={(e) =>
                  setForm((v) => ({ ...v, name: e.target.value }))
                }
              />
            </Field>
            <Field label="Site / location">
              <input
                required
                maxLength="160"
                name="siteName" value={form.siteName}
                onChange={(e) =>
                  setForm((v) => ({ ...v, siteName: e.target.value }))
                }
              />
            </Field>
            <Field label="Address" full>
              <input
                maxLength="300"
                name="address" value={form.address}
                onChange={(e) =>
                  setForm((v) => ({ ...v, address: e.target.value }))
                }
              />
            </Field>
            <Field label="Pincode">
              <input
                inputMode="numeric"
                pattern="[1-9][0-9]{5}"
                maxLength="6"
                name="pincode" value={form.pincode}
                onChange={(e) => lookupPin(e.target.value)}
              />
            </Field>
            <Field label="City / District">
              <input
                maxLength="100"
                name="city" value={form.city}
                onChange={(e) =>
                  setForm((v) => ({ ...v, city: e.target.value }))
                }
              />
            </Field>
            <Field label="State">
              <input
                maxLength="100"
                name="state" value={form.state}
                onChange={(e) =>
                  setForm((v) => ({ ...v, state: e.target.value }))
                }
              />
            </Field>
            <Field label="Canteen manager">
              <select name="managerUserId" value={form.managerUserId} onChange={e=>setForm(v=>({...v,managerUserId:e.target.value}))} disabled={loading}>
                <option value="">Not assigned</option>
                {users.filter(x=>x.role==='CANTEEN_MANAGER'&&x.status==='ACTIVE').map(x=><option key={x.id} value={x.id}>{x.name} ? {x.email}</option>)}
              </select>
            </Field>
            <Field label="Status"><select name="status" value={form.status} onChange={e=>setForm(v=>({...v,status:e.target.value}))}><option>ACTIVE</option><option>INACTIVE</option></select></Field>
            {!editing&&<div className="full"><button type="button" className="btn" disabled={saving} onClick={createManager}><Plus size={16}/>Create new manager</button><p className="muted-note">Your canteen draft will be kept while you create the manager.</p></div>}
          </AdminForm>
        </Modal>
      )}
    </>
  );
}   ;
