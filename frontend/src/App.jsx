import { useEffect, useMemo, useState } from "react";
import {
  Activity,
  Bell,
  CalendarDays,
  Check,
  ChevronDown,
  ClipboardList,
  Clock3,
  FileText,
  LayoutDashboard,
  LogOut,
  Menu,
  Plus,
  Search,
  Settings,
  Stethoscope,
  Users,
  X,
} from "lucide-react";
import { api, logout, save, user as getUser } from "./api";
const initial = [
  {
    token: "001",
    patient: "Aarav Sharma",
    doctor: "Dr. Meera Sen",
    type: "Online token",
    status: "In consultation",
    time: "09:10 AM",
  },
  {
    token: "002",
    patient: "Diya Das",
    doctor: "Dr. Meera Sen",
    type: "Scheduled",
    status: "Checked in",
    time: "09:30 AM",
  },
  {
    token: "003",
    patient: "Rohan Rai",
    doctor: "Dr. Meera Sen",
    type: "Online token",
    status: "Waiting",
    time: "09:42 AM",
  },
  {
    token: "004",
    patient: "Ananya Gupta",
    doctor: "Dr. Meera Sen",
    type: "Scheduled",
    status: "Waiting",
    time: "10:00 AM",
  },
  {
    token: "005",
    patient: "Kabir Thapa",
    doctor: "Dr. Arjun Roy",
    type: "Online token",
    status: "Waiting",
    time: "10:05 AM",
  },
];
const nav = [
  ["Overview", LayoutDashboard],
  ["Appointments", CalendarDays],
  ["Queue management", ClipboardList],
  ["Patients", Users],
  ["Doctors", Stethoscope],
  ["Prescriptions", FileText],
  ["Notifications", Bell],
];
function Badge({ children, tone = "gray" }) {
  return <span className={"badge " + tone}>{children}</span>;
}
function Login({ done }) {
  const [email, setEmail] = useState("admin@careflow.local"),
    [password, setPassword] = useState("Admin@123"),
    [error, setError] = useState(""),
    [busy, setBusy] = useState(false);
  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    try {
      const r = await api("/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      });
      save(r.token, r.user);
      done(r.user);
    } catch (e) {
      setError(e.message + " — or continue in preview mode.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="login-wrap">
      <form className="login-card" onSubmit={submit}>
        <div className="brand-mark big">+</div>
        <p className="eyebrow">SMART CLINIC PLATFORM</p>
        <h1>Welcome back</h1>
        <p className="muted">Sign in to manage your clinic operations.</p>
        <label>
          Email address
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </label>
        <label>
          Password
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </label>
        {error && <p className="error">{error}</p>}
        <button className="primary full" disabled={busy}>
          {busy ? "Signing in…" : "Sign in"}
        </button>
        <button
          type="button"
          className="text-button full"
          onClick={() =>
            done({ name: "Clinic Administrator", role: "ADMIN", demo: true })
          }
        >
          Continue in preview mode
        </button>
        <small className="hint">
          Demo credentials: admin@careflow.local / Admin@123
        </small>
      </form>
    </div>
  );
}
function Modal({ title, close, children }) {
  return (
    <div className="overlay" onMouseDown={close}>
      <div className="modal" onMouseDown={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <h3>{title}</h3>
          <button className="icon-btn" onClick={close}>
            <X size={18} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
export default function App() {
  const [me, setMe] = useState(getUser()),
    [section, setSection] = useState("Overview"),
    [queue, setQueue] = useState(initial),
    [query, setQuery] = useState(""),
    [modal, setModal] = useState(false),
    [toast, setToast] = useState(""),
    [connected, setConnected] = useState(false),
    [mobile, setMobile] = useState(false),
    [form, setForm] = useState({
      patientName: "",
      doctorId: "1",
      date: new Date().toISOString().slice(0, 10),
    });
  const rows = useMemo(
    () =>
      queue.filter((q) =>
        `${q.patient} ${q.doctor} ${q.token}`
          .toLowerCase()
          .includes(query.toLowerCase()),
      ),
    [queue, query],
  );
  useEffect(() => {
    if (!me || me.demo) return;
    Promise.allSettled([
      api("/queue/today"),
      api("/appointments/today"),
      api("/patients"),
      api("/prescriptions"),
    ]).then(([q, a, p, pr]) => {
      if (q.status === "fulfilled")
        setQueue(
          q.value.map((x) => ({
            id: x.id,
            appointmentId: x.appointmentId,
            token: String(x.tokenNumber).padStart(3, "0"),
            patient: x.patientName,
            doctor: x.doctorName,
            type: x.bookingType === "SCHEDULED" ? "Scheduled" : "Online token",
            status: x.status,
            time: "Today",
          })),
        );
      if (a.status === "fulfilled") setAppointments(a.value);
      if (p.status === "fulfilled") setPatients(p.value);
      if (pr.status === "fulfilled") setPrescriptions(pr.value);
      setConnected(true);
    });
  }, [me]);
  function note(s) {
    setToast(s);
    setTimeout(() => setToast(""), 2600);
  }
  async function book(e) {
    e.preventDefault();
    if (me.demo) {
      setQueue((q) => [
        ...q,
        {
          token: String(q.length + 1).padStart(3, "0"),
          patient: form.patientName,
          doctor: form.doctorId === "1" ? "Dr. Meera Sen" : "Dr. Arjun Roy",
          type: "Scheduled",
          status: "Waiting",
          time: form.time,
        },
      ]);
      setModal(false);
      return note("Preview appointment created");
    }
    try {
      const patient = await api("/patients", {
        method: "POST",
        body: JSON.stringify({ fullName: form.patientName, phone: form.phone }),
      });
      const start = new Date(`${form.date}T${form.time}:00`);
      const end = new Date(start.getTime() + 30 * 60000);
      const hh = String(end.getHours()).padStart(2, "0"),
        mm = String(end.getMinutes()).padStart(2, "0");
      await api("/appointments/scheduled", {
        method: "POST",
        body: JSON.stringify({
          patientId: patient.id,
          doctorId: Number(form.doctorId),
          appointmentDate: form.date,
          scheduledStart: form.time,
          scheduledEnd: `${hh}:${mm}`,
        }),
      });
      const [q, a, ps] = await Promise.all([
        api("/queue/today"),
        api("/appointments/today"),
        api("/patients"),
      ]);
      setQueue(
        q.map((x) => ({
          id: x.id,
          appointmentId: x.appointmentId,
          token: String(x.tokenNumber).padStart(3, "0"),
          patient: x.patientName,
          doctor: x.doctorName,
          type: x.bookingType === "SCHEDULED" ? "Scheduled" : "Online token",
          status: x.status,
          time: "Today",
        })),
      );
      setAppointments(a);
      setPatients(ps);
      note("Appointment booked successfully");
    } catch (e) {
      note(e.message);
    }
    setModal(false);
  }
  async function next() {
    if (me.demo) {
      let i = queue.findIndex((x) =>
        ["Waiting", "Checked in"].includes(x.status),
      );
      if (i < 0) return note("No waiting patients");
      setQueue((q) =>
        q.map((x, j) => (j === i ? { ...x, status: "In consultation" } : x)),
      );
      return note("Next patient called");
    }
    try {
      await api("/queue/call-next", { method: "POST" });
      const q = await api("/queue/today");
      setQueue(
        q.map((x) => ({
          id: x.id,
          appointmentId: x.appointmentId,
          token: String(x.tokenNumber).padStart(3, "0"),
          patient: x.patientName,
          doctor: x.doctorName,
          type: x.bookingType === "SCHEDULED" ? "Scheduled" : "Online token",
          status: x.status,
          time: "Today",
        })),
      );
      note("Next patient called");
    } catch (e) {
      note(e.message);
    }
  }
  async function check(row) {
    if (me.demo) {
      setQueue((q) =>
        q.map((x) =>
          x.token === row.token ? { ...x, status: "Checked in" } : x,
        ),
      );
      return note("Patient checked in");
    }
    try {
      await api(`/queue/${row.id}/check-in`, {
        method: "POST",
        body: JSON.stringify({ method: "MANUAL" }),
      });
      const q = await api("/queue/today");
      setQueue(
        q.map((x) => ({
          id: x.id,
          appointmentId: x.appointmentId,
          token: String(x.tokenNumber).padStart(3, "0"),
          patient: x.patientName,
          doctor: x.doctorName,
          type: x.bookingType === "SCHEDULED" ? "Scheduled" : "Online token",
          status: x.status,
          time: "Today",
        })),
      );
      note("Patient checked in");
    } catch (e) {
      note(e.message);
    }
  }
  async function complete(row) {
    const notes = window.prompt("Enter consultation notes before completing:");
    if (!notes) return;
    const medicine =
      window.prompt("Medicine name (leave blank if no prescription):") || "";
    const items = medicine.trim()
      ? [
          {
            medicineName: medicine,
            dosage: window.prompt("Dosage (as prescribed):") || "",
            frequency: window.prompt("Frequency (as prescribed):") || "",
            duration: window.prompt("Duration (as prescribed):") || "",
            instructions: window.prompt("Instructions:") || "",
          },
        ]
      : [];
    if (me.demo) {
      setQueue((q) =>
        q.map((x) =>
          x.token === row.token ? { ...x, status: "Completed" } : x,
        ),
      );
      return note("Consultation completed in preview mode");
    }
    try {
      await api(`/consultations/${row.appointmentId}/complete`, {
        method: "POST",
        body: JSON.stringify({
          clinicalNotes: notes,
          prescriptionNotes: "",
          items,
        }),
      });
      const q = await api("/queue/today");
      setQueue(
        q.map((x) => ({
          id: x.id,
          appointmentId: x.appointmentId,
          token: String(x.tokenNumber).padStart(3, "0"),
          patient: x.patientName,
          doctor: x.doctorName,
          type: x.bookingType === "SCHEDULED" ? "Scheduled" : "Online token",
          status: x.status,
          time: "Today",
        })),
      );
      note("Consultation completed");
    } catch (e) {
      note(e.message);
    }
  }
  if (!me) return <Login done={setMe} />;
  return (
    <div className="shell">
      <aside className={"sidebar " + (mobile ? "open" : "")}>
        <div className="brand">
          <div className="brand-mark">+</div>
          <div>
            <b>CareFlow</b>
            <small>SMART CLINIC</small>
          </div>
        </div>
        <div className="clinic">
          <div className="clinic-avatar">SC</div>
          <div>
            <b>Sunrise Clinic</b>
            <small>Clinic workspace</small>
          </div>
          <ChevronDown size={15} />
        </div>
        <p className="nav-label">WORKSPACE</p>
        <nav>
          {nav.map(([n, I]) => (
            <button
              key={n}
              className={"nav-item " + (section === n ? "active" : "")}
              onClick={() => {
                setSection(n);
                setMobile(false);
              }}
            >
              <I size={18} />
              {n}
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <button
            className="nav-item"
            onClick={() => note("Settings are planned for a later release")}
          >
            <Settings size={18} />
            Settings
          </button>
          <div className="profile">
            <div className="avatar">CA</div>
            <div className="profile-info">
              <b>{me.name || "Clinic Administrator"}</b>
              <small>{me.role || "ADMIN"}</small>
            </div>
            <button
              className="icon-btn"
              onClick={() => {
                logout();
                setMe(null);
              }}
            >
              <LogOut size={17} />
            </button>
          </div>
        </div>
      </aside>
      {mobile && <div className="scrim" onClick={() => setMobile(false)} />}
      <main className="main">
        <header className="topbar">
          <button
            className="icon-btn mobile-menu"
            onClick={() => setMobile(true)}
          >
            <Menu />
          </button>
          <span>
            Workspace <i>/</i> <b>{section}</b>
          </span>
          <div className="top-right">
            <span>
              {new Date().toLocaleDateString("en-IN", {
                weekday: "short",
                day: "numeric",
                month: "short",
              })}
            </span>
            <button
              className="icon-btn"
              onClick={() => setSection("Notifications")}
            >
              <Bell size={19} />
            </button>
            <div className="avatar">CA</div>
          </div>
        </header>
        <div className="page">
          <div className="page-title">
            <div>
              <p className="eyebrow">CLINIC WORKSPACE</p>
              <h1>{section}</h1>
              <p className="muted">
                {section === "Overview"
                  ? "Here is what is happening at your clinic today."
                  : `Manage ${section.toLowerCase()} for Sunrise Clinic.`}
              </p>
            </div>
            <div className="title-actions">
              <Badge tone={connected ? "green" : "blue"}>
                {connected ? "API connected" : "Preview workspace"}
              </Badge>
              <button className="primary" onClick={() => setModal(true)}>
                <Plus size={17} /> New booking
              </button>
            </div>
          </div>
          {section === "Overview" && (
            <>
              <div className="stats">
                {[
                  ["Patients today", "48", "+8 from yesterday", Users],
                  ["Appointments", "32", "6 awaiting check-in", CalendarDays],
                  ["In queue", "12", "Average wait 18 min", Clock3],
                  ["Completed", "20", "Consultations today", Check],
                ].map(([l, v, n, I]) => (
                  <div className="stat" key={l}>
                    <div className="stat-head">
                      {l}
                      <span>
                        <I size={18} />
                      </span>
                    </div>
                    <strong>{v}</strong>
                    <small>{n}</small>
                  </div>
                ))}
              </div>
              <div className="columns">
                <section className="panel">
                  <div className="panel-head">
                    <div>
                      <h2>Live queue</h2>
                      <p>Doctor-wise patient flow</p>
                    </div>
                    <div className="actions">
                      <Badge tone="green">● Live</Badge>
                      {(me.demo || me.role === "DOCTOR") && (
                        <button className="outline" onClick={next}>
                          Call next patient
                        </button>
                      )}
                    </div>
                  </div>
                  <div className="filter">
                    <div className="search">
                      <Search size={16} />
                      <input
                        placeholder="Search patient or token…"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                      />
                    </div>
                  </div>
                  <Queue
                    rows={rows}
                    check={
                      me.demo ||
                      me.role === "ADMIN" ||
                      me.role === "RECEPTIONIST"
                        ? check
                        : null
                    }
                    complete={me.demo || me.role === "DOCTOR" ? complete : null}
                  />
                  <div className="panel-foot">
                    Showing {rows.length} queue entries{" "}
                    <button
                      className="text-button"
                      onClick={() => setSection("Queue management")}
                    >
                      View full queue →
                    </button>
                  </div>
                </section>
                <section className="panel schedule">
                  <div className="panel-head">
                    <div>
                      <h2>Today's schedule</h2>
                      <p>Upcoming appointments</p>
                    </div>
                    <CalendarDays size={19} />
                  </div>
                  {[
                    ["09:30", "Diya Das", "Dr. Meera Sen", "Checked in"],
                    ["10:00", "Ananya Gupta", "Dr. Meera Sen", "Confirmed"],
                    ["10:30", "Kabir Thapa", "Dr. Arjun Roy", "Confirmed"],
                    ["11:00", "Mira Sharma", "Dr. Arjun Roy", "Confirmed"],
                  ].map((x) => (
                    <div className="schedule-row" key={x[0]}>
                      <b>
                        {x[0]}
                        <small>AM</small>
                      </b>
                      <div>
                        <strong>{x[1]}</strong>
                        <small>{x[2]}</small>
                      </div>
                      <Badge tone={x[3] === "Checked in" ? "green" : "gray"}>
                        {x[3]}
                      </Badge>
                    </div>
                  ))}
                  <button
                    className="text-button full"
                    onClick={() => setSection("Appointments")}
                  >
                    View appointments →
                  </button>
                </section>
              </div>
              <div className="columns lower">
                <section className="panel">
                  <div className="panel-head">
                    <div>
                      <h2>Doctor availability</h2>
                      <p>Current consultation status</p>
                    </div>
                    <button
                      className="text-button"
                      onClick={() => setSection("Doctors")}
                    >
                      Manage doctors
                    </button>
                  </div>
                  <div className="doctor-row">
                    <div className="doctor-avatar">MS</div>
                    <div>
                      <b>Dr. Meera Sen</b>
                      <small>General Physician · Room 01</small>
                    </div>
                    <Badge tone="green">Available</Badge>
                    <span className="muted">4 in queue</span>
                  </div>
                  <div className="doctor-row">
                    <div className="doctor-avatar blue">AR</div>
                    <div>
                      <b>Dr. Arjun Roy</b>
                      <small>Cardiologist · Room 02</small>
                    </div>
                    <Badge tone="purple">In consultation</Badge>
                    <span className="muted">3 in queue</span>
                  </div>
                </section>
                <section className="panel">
                  <div className="panel-head">
                    <div>
                      <h2>Recent activity</h2>
                      <p>Latest clinic updates</p>
                    </div>
                    <Activity size={18} />
                  </div>
                  <div className="activity">
                    <Check size={16} />
                    <div>
                      <b>Patient checked in</b>
                      <small>Diya Das · Token 002</small>
                    </div>
                    <time>2 min ago</time>
                  </div>
                  <div className="activity">
                    <CalendarDays size={16} />
                    <div>
                      <b>New appointment booked</b>
                      <small>Kabir Thapa · 10:30 AM</small>
                    </div>
                    <time>18 min ago</time>
                  </div>
                </section>
              </div>
            </>
          )}
          {section === "Queue management" && (
            <section className="panel">
              <div className="panel-head">
                <div>
                  <h2>Doctor queue</h2>
                  <p>Call the next eligible patient or check in a patient.</p>
                </div>
                {(me.demo || me.role === "DOCTOR") && (
                  <button className="primary" onClick={next}>
                    Call next patient
                  </button>
                )}
              </div>
              <Queue
                rows={rows}
                check={
                  me.demo || me.role === "ADMIN" || me.role === "RECEPTIONIST"
                    ? check
                    : null
                }
                complete={me.demo || me.role === "DOCTOR" ? complete : null}
              />
            </section>
          )}
          {section === "Appointments" && (
            <section className="panel">
              <div className="panel-head">
                <div>
                  <h2>Appointments</h2>
                  <p>Today's bookings and scheduled visits.</p>
                </div>
                <button className="primary" onClick={() => setModal(true)}>
                  <Plus size={16} /> New booking
                </button>
              </div>
              <Queue
                rows={queue}
                check={
                  me.demo || me.role === "ADMIN" || me.role === "RECEPTIONIST"
                    ? check
                    : null
                }
                complete={me.demo || me.role === "DOCTOR" ? complete : null}
              />
            </section>
          )}
          {section === "Patients" && (
            <section className="panel">
              <div className="panel-head">
                <div>
                  <h2>Patient directory</h2>
                  <p>Recently registered clinic patients</p>
                </div>
                <button className="primary" onClick={() => setModal(true)}>
                  <Plus size={15} /> Register patient & book
                </button>
              </div>
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>NAME</th>
                      <th>PHONE</th>
                      <th>DATE OF BIRTH</th>
                    </tr>
                  </thead>
                  <tbody>
                    {patients.map((p) => (
                      <tr key={p.id}>
                        <td>
                          <b>{p.fullName}</b>
                        </td>
                        <td>{p.phone}</td>
                        <td>{p.dateOfBirth || "—"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {patients.length === 0 && (
                <div className="placeholder">
                  <p>
                    No patient records yet. Register a patient through New
                    booking.
                  </p>
                </div>
              )}
            </section>
          )}
          {section === "Doctors" && (
            <section className="panel">
              <div className="panel-head">
                <div>
                  <h2>Clinic doctors</h2>
                  <p>Doctors configured for this clinic</p>
                </div>
              </div>
              <div className="doctor-row">
                <div className="doctor-avatar">MS</div>
                <div>
                  <b>Dr. Meera Sen</b>
                  <small>General Physician · Room 01</small>
                </div>
                <Badge tone="green">Active</Badge>
              </div>
              <div className="doctor-row">
                <div className="doctor-avatar blue">AR</div>
                <div>
                  <b>Dr. Arjun Roy</b>
                  <small>Cardiologist · Room 02</small>
                </div>
                <Badge tone="green">Active</Badge>
              </div>
            </section>
          )}
          {section === "Prescriptions" && (
            <section className="panel">
              <div className="panel-head">
                <div>
                  <h2>Digital prescriptions</h2>
                  <p>Prescriptions issued after completed consultations</p>
                </div>
              </div>
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>PATIENT</th>
                      <th>DOCTOR</th>
                      <th>ISSUED</th>
                      <th>NOTES</th>
                    </tr>
                  </thead>
                  <tbody>
                    {prescriptions.map((pr) => (
                      <tr key={pr.id}>
                        <td>
                          <b>{pr.patient_name}</b>
                        </td>
                        <td>{pr.doctor_name}</td>
                        <td>{String(pr.issued_at).slice(0, 10)}</td>
                        <td>{pr.notes || "—"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {prescriptions.length === 0 && (
                <div className="placeholder">
                  <p>No prescriptions have been issued yet.</p>
                </div>
              )}
            </section>
          )}
          {section === "Notifications" && (
            <section className="panel placeholder">
              <div className="placeholder-icon">
                <Bell />
              </div>
              <h2>Notification centre</h2>
              <p>
                Follow-up reminders are recorded in the notification log.
                WhatsApp delivery requires Cloud API credentials.
              </p>
              <small>
                Provider integration is not enabled in this release.
              </small>
            </section>
          )}
        </div>
      </main>
      {modal && (
        <Modal
          title="Create scheduled appointment"
          close={() => setModal(false)}
        >
          <form className="form" onSubmit={book}>
            <label>
              Patient name
              <input
                required
                placeholder="Enter patient name"
                value={form.patientName}
                onChange={(e) =>
                  setForm({ ...form, patientName: e.target.value })
                }
              />
            </label>
            <label>
              Doctor
              <select
                value={form.doctorId}
                onChange={(e) => setForm({ ...form, doctorId: e.target.value })}
              >
                <option value="1">Dr. Meera Sen — General Physician</option>
                <option value="2">Dr. Arjun Roy — Cardiologist</option>
              </select>
            </label>
            <label>
              Appointment date
              <input
                type="date"
                required
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
              />
            </label>
            <label>
              Appointment time
              <input
                type="time"
                required
                value={form.time}
                onChange={(e) => setForm({ ...form, time: e.target.value })}
              />
            </label>
            <p className="hint">
              {me.demo
                ? "Preview mode adds a local sample entry."
                : "A new patient profile and 30-minute receptionist appointment will be created in the database."}
            </p>
            <div className="form-actions">
              <button
                type="button"
                className="outline"
                onClick={() => setModal(false)}
              >
                Cancel
              </button>
              <button className="primary">Create appointment</button>
            </div>
          </form>
        </Modal>
      )}
      {toast && (
        <div className="toast">
          <Check size={16} />
          {toast}
        </div>
      )}
    </div>
  );
}
function Queue({ rows, check, complete }) {
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>TOKEN</th>
            <th>PATIENT</th>
            <th>DOCTOR</th>
            <th>TYPE</th>
            <th>STATUS</th>
            <th>ACTION</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.token}>
              <td>
                <b className="token">{r.token}</b>
              </td>
              <td>
                <b>{r.patient}</b>
                <small className="sub">{r.time}</small>
              </td>
              <td>{r.doctor}</td>
              <td>{r.type}</td>
              <td>
                <Badge
                  tone={
                    r.status === "In consultation"
                      ? "purple"
                      : r.status === "Checked in"
                        ? "green"
                        : "gray"
                  }
                >
                  {r.status}
                </Badge>
              </td>
              <td>
                {r.status === "Waiting" && check ? (
                  <button className="mini" onClick={() => check(r)}>
                    Check in
                  </button>
                ) : r.status === "In consultation" && complete ? (
                  <button className="mini" onClick={() => complete(r)}>
                    Complete
                  </button>
                ) : (
                  "—"
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
