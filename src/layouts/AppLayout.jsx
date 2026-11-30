import { createElement, useEffect, useMemo, useRef, useState } from "react";
import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  Boxes,
  BarChart3,
  LogOut,
  Menu,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Building2,
  Truck,
  ClipboardList,
  BookOpen,
  UserRoundCog,
  FileSignature,
  X,
  IndianRupee,
  Flame,
  NotebookTabs,
  WalletCards,
  CalendarCheck2,
  UtensilsCrossed,
  Tags,
  HandCoins,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { isAdmin } from "../utils/access";
import { useCanteen } from "../context/CanteenContext";

const groups = [
  { label: "Overview", items: [["/dashboard", "Dashboard", LayoutDashboard]] },
  {
    label: "Daily Operations",
    items: [
      ["/kitchen-stock", "Current Stock", Boxes],
      ["/purchases", "Purchases", ClipboardList],
      ["/consumption", "Consumption", NotebookTabs],
      ["/gas", "Gas", Flame],
      ["/daily-sales", "Sales", IndianRupee],
      ["/expenses", "Manual Expenses", WalletCards],
      ["/foods", "Food Items", UtensilsCrossed],
      ["/categories", "Categories", Tags],
    ],
  },
  {
    label: "Reports",
    items: [
      ["/reports", "Reports", BarChart3],
      ["/daily-closing", "Daily Closing", CalendarCheck2],
      ["/day-book", "Day Book", BookOpen],
    ],
  },
  {
    label: "Management",
    items: [
      ["/canteens", "Canteens", Building2],
      ["/contracts", "Contracts", FileSignature],
      ["/managers", "Manager", UserRoundCog],
      ["/staff", "Staff", Users],
    ],
  },
 
  { label: "Suppliers", items: [["/suppliers", "Suppliers", Truck], ["/vendor-payments", "Vendor Payments", HandCoins]] },
];
const flat = groups.flatMap((g) => g.items);
const routeMatches = (path, to) => path === to || path.startsWith(`${to}/`);
const logs = console;

export default function AppLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobile, setMobile] = useState(false);
  const { user, logout } = useAuth();
  const { canteens, activeCanteenId, activeCanteen, selectCanteen } =
    useCanteen();
  const navigate = useNavigate();
  const location = useLocation();
  const current = [...flat]
    .sort((a, b) => b[0].length - a[0].length)
    .find(([path]) => routeMatches(location.pathname, path));
  const title = current?.[1] || "Canteen Operations";
  const adminOnly = new Set([
    "/canteens",
    "/contracts",
    "/managers",
    "/members",
    "/staff",
  ]);
  const operationalOnly = new Set(["/foods", "/categories"]);
  const visibleGroups = groups
    .map((group) => ({
      ...group,
      items: group.items.filter(([to]) => (!adminOnly.has(to) || isAdmin(user)) && (!operationalOnly.has(to) || user?.role !== 'STAFF')),
    }))
    .filter((group) => group.items.length);

  useEffect(() => {
    logs.info("Navigation visibility resolved", {
      role: user?.role,
      groups: visibleGroups.length,
    });
    if (!visibleGroups.length) logs.error("Navigation has no visible groups");
  }, [user?.role, visibleGroups.length]);

  useEffect(() => {
    setMobile(false);
  }, [location.pathname]);
  useEffect(() => {
    if (!mobile) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") setMobile(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.classList.add("nav-open");
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.classList.remove("nav-open");
    };
  }, [mobile]);

  const signout = async () => {
    logs.info("Signing out");
    try {
      await logout();
      navigate("/login", { replace: true });
    } catch (error) {
      logs.error("Sign out failed", { message: error.message });
    }
  };
  return (
    <div className="app-shell">
      <aside
        id="primary-navigation"
        aria-label="Primary navigation"
        className={`sidebar ${collapsed ? "collapsed" : ""} ${mobile ? "mobile-open" : ""}`}
      >
        <div className="brand-row">
          <img className="brand-logo-placeholder" src="/krishna.jpeg" alt="" />
          <div className="brand-copy">
            <strong>Krishna Facility</strong>
            <span>Canteen Operations</span>
          </div>
          <button
            className="sidebar-close"
            aria-label="Close navigation"
            onClick={() => setMobile(false)}
          >
            <X size={18} />
          </button>
        </div>
       
        <nav className="side-nav">
          {visibleGroups.map((group) => (
            <div className="nav-group" key={group.label}>
              <span className="nav-label">{group.label}</span>
              {group.items.map(([to, label, Icon]) => (
                <NavLink
                  key={to}
                  to={to}
                  className={() =>
                    `side-link ${(to === "/inventory" && location.pathname !== "/inventory" ? false : routeMatches(location.pathname, to)) ? "active" : ""}`
                  }
                  aria-current={
                    (
                      to === "/inventory" && location.pathname !== "/inventory"
                        ? false
                        : routeMatches(location.pathname, to)
                    )
                      ? "page"
                      : undefined
                  }
                  title={collapsed ? label : undefined}
                >
                  {createElement(Icon, { size: 18 })}
                  <span>{label}</span>
                </NavLink>
              ))}
            </div>
          ))}
        </nav>
           <div className="sidebar-user sidebar-user-top">
          <div className="avatar sidebar-avatar">
            {(user?.name || "A").slice(0, 2).toUpperCase()}
          </div>
          <div>
            <strong>{user?.name || "Admin"}</strong>
            <span>{user?.role || "ADMIN"}</span>
          </div>
          <button
            className="sidebar-logout"
            aria-label="Logout"
            title="Logout"
            onClick={signout}
          >
            <LogOut size={16} />
          </button>
        </div>
        <button
          className="collapse-control"
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          aria-expanded={!collapsed}
          onClick={() => setCollapsed((v) => !v)}
        >
          {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
          <span>Collapse sidebar</span>
        </button>
      </aside>
      {mobile && (
        <button
          className="mobile-backdrop"
          aria-label="Close navigation"
          onClick={() => setMobile(false)}
        />
      )}
      <main className={`main-shell ${collapsed ? "sidebar-collapsed" : ""}`}>
        <header className="topbar">
          <div className="topbar-left">
            <button
              className="icon-btn mobile-menu"
              aria-label="Open navigation"
              aria-controls="primary-navigation"
              aria-expanded={mobile}
              onClick={() => setMobile(true)}
            >
              <Menu size={19} />
            </button>
            <div className="breadcrumb" aria-label="Breadcrumb">
              <span>Krishna Facility</span>
              <b>/</b>
              <strong>{title}</strong>
            </div>
          </div>
          <div className="top-actions">
            {isAdmin(user) || canteens.length > 1 ? (
              <CanteenSwitcher
                canteens={canteens}
                activeCanteenId={activeCanteenId}
                activeCanteen={activeCanteen}
                selectCanteen={selectCanteen}
                path={location.pathname}
              />
            ) : (
              <div className="canteen-switcher">
                <Building2 size={16} />
                <strong>{activeCanteen?.name || "Assigned canteen"}</strong>
              </div>
            )}
            <div
              className="user-chip"
              aria-label={`Signed in as ${user?.name || "Admin"}, ${user?.role || "ADMIN"}`}
            >
              <div className="avatar">
                {(user?.name || "A").slice(0, 2).toUpperCase()}
              </div>
              <div>
                <strong>{user?.name || "Admin"}</strong>
                <span>{user?.role || "ADMIN"}</span>
              </div>
            </div>
          </div>
        </header>
        <div className="content">
          <Outlet key={activeCanteenId || "no-canteen"} />
        </div>
      </main>
    </div>
  );
}

function canteenLabel(canteen) {
  if (!canteen) return "Assigned canteen";
  return `${canteen.name || "Canteen"}${canteen.siteName ? ` — ${canteen.siteName}` : ""}`;
}

function CanteenSwitcher({ canteens, activeCanteenId, activeCanteen, selectCanteen, path }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const rootRef = useRef(null);
  const visibleCanteens = useMemo(() => {
    const search = query.trim().toLowerCase();
    if (!search) return canteens;
    return canteens.filter((canteen) => canteenLabel(canteen).toLowerCase().includes(search));
  }, [canteens, query]);

  useEffect(() => {
    if (!open) return undefined;
    logs.info("Canteen dropdown opened", { count: canteens.length });
    const close = (event) => {
      if (!rootRef.current?.contains(event.target)) setOpen(false);
    };
    const onKey = (event) => {
      if (event.key === "Escape") {
        logs.info("Canteen dropdown closed from keyboard");
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, canteens.length]);

  const choose = (id) => {
    if (!canteens.some((canteen) => canteen.id === id)) {
      logs.error("Invalid canteen selection ignored", { canteenId: id });
      return;
    }
    logs.info("Changing active canteen", { canteenId: id, path });
    selectCanteen(id);
    setOpen(false);
    setQuery("");
  };

  return (
    <div className="canteen-switcher canteen-switcher-custom" ref={rootRef}>
      <Building2 size={16} />
      <button
        type="button"
        className="canteen-switcher-trigger"
        aria-haspopup="listbox"
        aria-expanded={open}
        title={canteenLabel(activeCanteen)}
        onClick={() => setOpen((value) => !value)}
      >
        <span>{canteenLabel(activeCanteen)}</span>
        <ChevronDown size={15} />
      </button>
      {open && (
        <div className="canteen-switcher-menu" role="listbox" aria-label="Active canteen">
          <input
            autoFocus
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search canteen"
            aria-label="Search canteen"
          />
          <div className="canteen-switcher-options">
            {visibleCanteens.map((canteen) => (
              <button
                key={canteen.id}
                type="button"
                role="option"
                aria-selected={canteen.id === activeCanteenId}
                className={canteen.id === activeCanteenId ? "active" : ""}
                title={canteenLabel(canteen)}
                onClick={() => choose(canteen.id)}
              >
                <span>{canteen.name}</span>
                {canteen.siteName && <small>{canteen.siteName}</small>}
              </button>
            ))}
            {!visibleCanteens.length && <div className="canteen-switcher-empty">No canteen found</div>}
          </div>
        </div>
      )}
    </div>
  );
}
