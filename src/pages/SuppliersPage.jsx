import { useCallback, useEffect, useRef, useState } from "react";
import { Plus, RefreshCw } from "lucide-react";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { isAdmin } from "../utils/access";
import { useSubmissionLock } from "../utils/submission";
import {
  normalizeSupplier,
  supplierErrors,
  states,
  stateKey,
} from "../utils/supplierValidation";
import { Badge, ErrorState, Modal, PageHeader } from "../components/UI";
import DataTable from "../components/DataTable";
import RowActions from "../components/RowActions";
import MobileInput from "../components/MobileInput";
const logs = console;
const blank = {
  name: "",
  company: "",
  phone: "",
  email: "",
  gstNumber: "",
  address: "",
  city: "",
  state: "",
  pincode: "",
  status: "ACTIVE",
};
const fields = [
  ["name", "Contact name", 120],
  ["company", "Company", 120],
  ["phone", "Mobile", 13],
  ["email", "Email", 160],
  ["gstNumber", "GSTIN (optional)", 15],
  ["address", "Registered address / street", 300],
  ["pincode", "Pincode", 6],
  ["city", "City / District", 100],
];
export default function SuppliersPage() {
  const { user } = useAuth(),
    admin = isAdmin(user),
    toast = useToast(),
    runOnce = useSubmissionLock();
  const [rows, setRows] = useState([]),
    [loading, setLoading] = useState(true),
    [error, setError] = useState(""),
    [open, setOpen] = useState(false),
    [editing, setEditing] = useState(null),
    [form, setForm] = useState(blank),
    [errors, setErrors] = useState({}),
    [saving, setSaving] = useState(false),
    [pinNote, setPinNote] = useState("");
  const formRef = useRef(null),
    pinVersion = useRef(0);
  const load = useCallback(async () => {
    setLoading(true);
    try {
      const suppliers = await api.get("/suppliers", {
        params: admin ? { scope: "all" } : {},
      });
      setRows(suppliers.data?.data?.suppliers || []);
      setError("");
      logs.info("Supplier master loaded");
    } catch (e) {
      logs.error("Supplier loading failed");
      setError(e.response?.data?.message || "Unable to load suppliers");
    } finally {
      setLoading(false);
    }
  }, [admin]);
  useEffect(() => {
    load();
  }, [load]);
  const set = (key, value) => {
    setForm((v) => ({ ...v, [key]: value }));
    setErrors((v) => ({ ...v, [key]: undefined }));
  };
  const start = (row) => {
    pinVersion.current++;
    setEditing(row || null);
    setErrors({});
    setPinNote("");
    setForm(row ? { ...blank, ...normalizeSupplier(row) } : { ...blank });
    setOpen(true);
  };
  const lookup = async (pin) => {
    set("pincode", pin);
    const version = ++pinVersion.current;
    setPinNote("");
    if (!/^[1-9]\d{5}$/.test(pin)) return;
    const oldAddress = form.address,
      oldCity = form.city,
      oldState = form.state;
    try {
      const response = await api.get("/suppliers/pincode/" + pin);
      if (version !== pinVersion.current) return;
      const address = response.data?.data || {};
      const state =
        Object.values(states).find(
          (x) => stateKey(x) === stateKey(address.state),
        ) || "";
      const street = [address.postOffice, address.district]
        .filter(Boolean)
        .join(", ");
      setForm((v) =>
        v.pincode !== pin
          ? v
          : {
              ...v,
              address:
                v.address === oldAddress ? street || v.address : v.address,
              city: v.city === oldCity ? address.city || v.city : v.city,
              state: v.state === oldState ? state || v.state : v.state,
            },
      );
      logs.info("Supplier pincode lookup completed");
    } catch {
      if (version !== pinVersion.current) return;
      logs.error("Supplier pincode lookup failed");
      setPinNote("Lookup unavailable. Enter city and state manually.");
    }
  };
  const showErrors = (next) => {
    setErrors(next);
    requestAnimationFrame(() =>
      formRef.current?.elements.namedItem(Object.keys(next)[0])?.focus(),
    );
  };
  const submit = (e) => {
    e.preventDefault();
    runOnce(async () => {
      const next = supplierErrors(form);
      if (Object.keys(next).length) {
        logs.error("Supplier form validation failed", {
          fields: Object.keys(next),
        });
        showErrors(next);
        return;
      }
      setSaving(true);
      try {
        const payload = normalizeSupplier(form);
        if (editing) await api.put("/suppliers/" + editing.id, payload);
        else await api.post("/suppliers", payload);
        logs.info("Supplier saved");
        toast(editing ? "Supplier updated" : "Supplier created");
        pinVersion.current++;
        setOpen(false);
        await load();
      } catch (e) {
        logs.error("Supplier save failed");
        const details = e.response?.data?.details;
        const next = Object.fromEntries(
          (Array.isArray(details) ? details : [])
            .filter((x) => x.field)
            .map((x) => [x.field, x.message]),
        );
        showErrors(next);
        toast(e.response?.data?.message || "Unable to save supplier", "error");
      } finally {
        setSaving(false);
      }
    });
  };
  const columns = [
    { key: "name", label: "Supplier" },
    { key: "company", label: "Company" },
    { key: "phone", label: "Mobile" },
    { key: "gstNumber", label: "GSTIN" },
    {
      key: "address",
      label: "Address",
      render: (r) =>
        [r.address, r.city, r.state, r.pincode].filter(Boolean).join(", "),
    },
    {
      key: "status",
      label: "Status",
      render: (r) => <Badge>{r.status}</Badge>,
    },
    {
      key: "actions",
      label: "Actions",
      render: (r) => (
        <RowActions
          label={"Actions for " + r.name}
          items={[{ label: "Edit", onClick: () => start(r) }]}
        />
      ),
    },
  ];
  return (
    <>
      <PageHeader
        title="Suppliers"
        description="Manage supplier details and the canteens they supply."
        actions={
          <>
            <button className="btn" onClick={load}>
              <RefreshCw size={16} />
              Refresh
            </button>
            <button className="btn btn-primary" onClick={() => start()}>
              <Plus size={16} />
              Add Supplier
            </button>
          </>
        }
      />
      <section className="panel">
        {error ? (
          <ErrorState message={error} onRetry={load} />
        ) : (
          <DataTable
            columns={columns}
            rows={rows}
            loading={loading}
            emptyTitle="No suppliers found"
          />
        )}
      </section>
      {open && (
        <Modal
          title={editing ? "Edit Supplier" : "Add Supplier"}
          onClose={() => {
            if (!saving) {
              pinVersion.current++;
              setOpen(false);
            }
          }}
          footer={
            <>
              <button
                className="btn"
                disabled={saving}
                onClick={() => {
                  pinVersion.current++;
                  setOpen(false);
                }}
              >
                Cancel
              </button>
              <button
                className="btn btn-primary"
                form="supplier-form"
                disabled={saving || loading}
              >
                {saving ? "Saving..." : "Save Supplier"}
              </button>
            </>
          }
        >
          <form
            ref={formRef}
            id="supplier-form"
            className="form-grid"
            noValidate
            onSubmit={submit}
          >
            {fields.map(([key, label, max]) => (
              <label key={key} className={key === "address" ? "full" : ""}>
                <span>
                  {label}
                  {["name", "phone"].includes(key) ? " *" : ""}
                </span>
                {key === "phone" ? (
                  <MobileInput
                    name={key}
                    value={form[key]}
                    aria-invalid={Boolean(errors[key])}
                    onChange={(value) => set(key, value)}
                  />
                ) : (
                  <input
                    name={key}
                    maxLength={max}
                    value={form[key]}
                    type={key === "email" ? "email" : "text"}
                    inputMode={key === "pincode" ? "tel" : undefined}
                    aria-invalid={Boolean(errors[key])}
                    onChange={(e) =>
                      key === "pincode"
                        ? lookup(e.target.value)
                        : set(
                            key,
                            key === "gstNumber"
                              ? e.target.value.toUpperCase()
                              : e.target.value,
                          )
                    }
                  />
                )}{" "}
                {errors[key] && (
                  <small className="form-error" role="alert">
                    {errors[key]}
                  </small>
                )}
              </label>
            ))}
            <label>
              <span>State</span>
              <select
                name="state"
                value={form.state}
                onChange={(e) => set("state", e.target.value)}
              >
                <option value="">Select state</option>
                {Object.values(states).map((state) => (
                  <option key={state}>{state}</option>
                ))}
              </select>
              {errors.state && (
                <small className="form-error">{errors.state}</small>
              )}
            </label>
            <label>
              <span>Status</span>
              <select
                name="status"
                value={form.status}
                onChange={(e) => set("status", e.target.value)}
              >
                <option>ACTIVE</option>
                <option>INACTIVE</option>
              </select>
              {errors.status && (
                <small className="form-error">{errors.status}</small>
              )}
            </label>
            {pinNote && (
              <p className="full" role="status">
                {pinNote}
              </p>
            )}
            {/* <p className="full muted-note">GSTIN checks cover format, checksum and address state. Confirm the legal name and registered address using <a href="https://www.gst.gov.in/" target="_blank" rel="noreferrer">GST Portal Search Taxpayer</a>. These checks do not confirm registration status or street address.</p> */}
          </form>
        </Modal>
      )}
    </>
  );
}
