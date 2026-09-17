import { useState, useEffect } from 'react';

// Seeded student accounts for instant demo testing
const DEFAULT_ACCOUNTS = [
  { name: 'Ruthick K', email: 'ruthick@rvu.edu.in', password: 'password123', rollNo: 'RVU24BTECH001', dept: 'School of Computer Science & Engineering', cgpa: '9.2', attendance: '94%' },
  { name: 'Sample Student', email: 'student@rvu.edu.in', password: 'password123', rollNo: 'RVU24BTECH042', dept: 'School of Computer Science & Engineering', cgpa: '8.8', attendance: '91%' }
];

export default function AuthModule({ initialMode = 'login' }) {
  const [isLogin, setIsLogin] = useState(initialMode === 'login');
  const [prevMode, setPrevMode] = useState(initialMode);
  const [showPassword, setShowPassword] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [feedback, setFeedback] = useState({ type: '', text: '' });
  const [loggedInUser, setLoggedInUser] = useState(null);

  // Synchronizing parent prop state safely
  if (initialMode !== prevMode) {
    setPrevMode(initialMode);
    setIsLogin(initialMode === 'login');
  }

  useEffect(() => {
    if (!localStorage.getItem('rvu_student_accounts')) {
      localStorage.setItem('rvu_student_accounts', JSON.stringify(DEFAULT_ACCOUNTS));
    }
    const current = localStorage.getItem('rvu_current_user');
    if (current) {
      try { setLoggedInUser(JSON.parse(current)); } catch { localStorage.removeItem('rvu_current_user'); }
    }
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (feedback.text) setFeedback({ type: '', text: '' });
  };

  const handleLogout = () => {
    setLoggedInUser(null);
    localStorage.removeItem('rvu_current_user');
    setFormData({ name: '', email: '', password: '' });
    setFeedback({ type: 'info', text: 'You have signed out successfully.' });
    setIsLogin(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleanEmail = formData.email.trim().toLowerCase();
    const cleanPassword = formData.password;
    let accounts = [];
    try { accounts = JSON.parse(localStorage.getItem('rvu_student_accounts') || '[]'); } catch { accounts = []; }

    if (isLogin) {
      const user = accounts.find(a => a.email.toLowerCase() === cleanEmail && a.password === cleanPassword);
      if (user) {
        setLoggedInUser(user);
        localStorage.setItem('rvu_current_user', JSON.stringify(user));
        setFeedback({ type: 'success', text: `Welcome back, ${user.name}!` });
      } else {
        setFeedback({ type: 'error', text: 'Invalid email or password. Please verify or register.' });
      }
    } else {
      const cleanName = formData.name.trim();
      if (!cleanName) return setFeedback({ type: 'error', text: 'Please enter your full name.' });
      if (!cleanEmail.includes('@')) return setFeedback({ type: 'error', text: 'Please enter a valid college email.' });
      if (cleanPassword.length < 4) return setFeedback({ type: 'error', text: 'Password must be at least 4 characters.' });
      if (accounts.some(a => a.email.toLowerCase() === cleanEmail)) {
        return setFeedback({ type: 'error', text: 'Email is already registered! Please sign in.' });
      }

      const newStudent = {
        name: cleanName,
        email: cleanEmail,
        password: cleanPassword,
        rollNo: `RVU26BTECH${Math.floor(100 + Math.random() * 900)}`,
        dept: 'School of Computer Science & Engineering',
        cgpa: '8.8',
        attendance: '92%'
      };
      accounts.push(newStudent);
      localStorage.setItem('rvu_student_accounts', JSON.stringify(accounts));
      setLoggedInUser(newStudent);
      localStorage.setItem('rvu_current_user', JSON.stringify(newStudent));
      setFeedback({ type: 'success', text: `🎉 Student Account Created for ${cleanName}!` });
    }
  };

  // LOGGED IN DASHBOARD VIEW
  if (loggedInUser) {
    return (
      <div style={isFullscreen ? styles.overlay : styles.card}>
        <div style={styles.header}>
          <div style={styles.topRow}>
            <span style={styles.badge}>STUDENT DASHBOARD</span>
            <button type="button" onClick={() => setIsFullscreen(!isFullscreen)} style={styles.btnSmall}>
              {isFullscreen ? '✕ Exit' : '⛶ Fullscreen'}
            </button>
          </div>
          <h1 style={styles.title}>RV UNIVERSITY</h1>
          <p style={styles.sub}>{loggedInUser.dept}</p>
        </div>
        <div style={{ margin: '14px 0', textAlign: 'center' }}>
          <div style={styles.avatar}>{loggedInUser.name.charAt(0).toUpperCase()}</div>
          <h2 style={{ color: '#0A2240', margin: '6px 0 2px', fontSize: '19px' }}>{loggedInUser.name}</h2>
          <p style={{ color: '#475569', fontSize: '13px', margin: '0 0 2px' }}>Roll No: <strong>{loggedInUser.rollNo}</strong></p>
          <p style={{ color: '#64748b', fontSize: '12px', margin: '0 0 12px' }}>{loggedInUser.email}</p>
          <div style={styles.pillRow}>
            <span style={styles.pillGreen}>● Attendance: {loggedInUser.attendance}</span>
            <span style={styles.pillBlue}>★ CGPA: {loggedInUser.cgpa}</span>
            <span style={styles.pillAmber}>Enrolled</span>
          </div>
          <div style={styles.actionList}>
            <button type="button" style={styles.btnAction} onClick={() => alert('Notice: CS3301 Project review on Thursday.')}>📢 Campus Notices</button>
            <button type="button" style={styles.btnAction} onClick={() => alert('Assignment: Upload lab source code.')}>📝 Submit Assignment</button>
            <button type="button" style={styles.btnAction} onClick={() => alert('Timetable: Mon-Fri 9:00 AM - 4:30 PM.')}>📅 Class Timetable</button>
          </div>
          <button type="button" onClick={handleLogout} style={styles.btnLogout}>Sign Out</button>
        </div>
      </div>
    );
  }

  // LOGIN & REGISTRATION VIEW
  return (
    <div style={isFullscreen ? styles.overlay : styles.card}>
      <div style={styles.header}>
        <div style={styles.topRow}>
          <span style={styles.badge}>OFFICIAL STUDENT PORTAL</span>
          <button type="button" onClick={() => setIsFullscreen(!isFullscreen)} style={styles.btnSmall}>
            {isFullscreen ? '✕ Exit' : '⛶ Fullscreen'}
          </button>
        </div>
        <h1 style={styles.title}>RV UNIVERSITY</h1>
        <p style={styles.sub}>School of Computer Science & Engineering</p>
      </div>

      <h2 style={{ color: '#0A2240', fontSize: '18px', margin: '0 0 4px' }}>
        {isLogin ? 'Student Login' : 'Create Student Account'}
      </h2>
      <p style={{ fontSize: '12px', color: '#64748b', margin: '0 0 14px' }}>
        {isLogin ? 'Enter college email & password' : 'Fill name, college email & password'}
      </p>

      {/* Tab Controls */}
      <div style={styles.tabs}>
        <button
          type="button"
          style={isLogin ? styles.tabActive : styles.tabInactive}
          onClick={() => { setIsLogin(true); setFeedback({ type: '', text: '' }); }}
        >
          Login
        </button>
        <button
          type="button"
          style={!isLogin ? styles.tabActive : styles.tabInactive}
          onClick={() => { setIsLogin(false); setFeedback({ type: '', text: '' }); }}
        >
          Create Account
        </button>
      </div>

      {/* Notifications */}
      {feedback.text && (
        <div style={{
          padding: '8px 12px',
          marginBottom: '12px',
          borderRadius: '5px',
          fontSize: '12px',
          backgroundColor: feedback.type === 'error' ? '#fee2e2' : '#dcfce7',
          color: feedback.type === 'error' ? '#991b1b' : '#166534',
          border: `1px solid ${feedback.type === 'error' ? '#f87171' : '#86efac'}`
        }}>
          {feedback.text}
        </div>
      )}

      {/* Controlled Form */}
      <form onSubmit={handleSubmit} style={styles.form}>
        {!isLogin && (
          <div style={styles.group}>
            <label style={styles.label}>Full Name *</label>
            <input type="text" name="name" placeholder="e.g. Ruthick Kumar" value={formData.name} onChange={handleChange} style={styles.input} required />
          </div>
        )}

        <div style={styles.group}>
          <label style={styles.label}>College Email ID *</label>
          <input type="email" name="email" placeholder="name@rvu.edu.in" value={formData.email} onChange={handleChange} style={styles.input} required />
        </div>

        <div style={styles.group}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <label style={styles.label}>Password *</label>
            <button type="button" onClick={() => setShowPassword(!showPassword)} style={styles.btnToggle}>
              {showPassword ? 'Hide 👁️' : 'Show 👁️'}
            </button>
          </div>
          <input type={showPassword ? 'text' : 'password'} name="password" placeholder="Min 4 characters" value={formData.password} onChange={handleChange} style={styles.input} required />
        </div>

        <button type="submit" style={styles.btnSubmit}>
          {isLogin ? 'Sign In to Portal ➔' : 'Create Student Account ➔'}
        </button>
      </form>

      {/* Demo helper */}
      <div style={styles.demo}>
        <strong>Demo Login:</strong> <code>student@rvu.edu.in</code> | <code>password123</code>
      </div>
    </div>
  );
}

// Compact styles object
const styles = {
  card: { maxWidth: '420px', margin: '20px auto', padding: '24px', borderRadius: '10px', boxShadow: '0 6px 20px rgba(10,34,64,0.12)', backgroundColor: '#ffffff', fontFamily: "'Segoe UI', Arial, sans-serif" },
  overlay: { position: 'fixed', inset: 0, backgroundColor: '#ffffff', zIndex: 99999, overflowY: 'auto', padding: '24px 20px', maxWidth: '500px', margin: '0 auto', boxShadow: '0 0 40px rgba(0,0,0,0.25)', fontFamily: "'Segoe UI', Arial, sans-serif" },
  header: { backgroundColor: '#0A2240', padding: '14px', borderRadius: '8px', marginBottom: '14px', textAlign: 'center' },
  topRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' },
  badge: { fontSize: '10px', backgroundColor: 'rgba(242,169,0,0.2)', color: '#F2A900', padding: '2px 6px', borderRadius: '4px', fontWeight: 'bold' },
  btnSmall: { background: 'none', border: '1px solid rgba(242,169,0,0.6)', color: '#F2A900', padding: '2px 6px', borderRadius: '4px', fontSize: '10px', cursor: 'pointer' },
  title: { color: '#F2A900', margin: 0, fontSize: '19px', fontWeight: '800', letterSpacing: '1px' },
  sub: { color: '#cbd5e1', margin: '2px 0 0', fontSize: '11px' },
  tabs: { display: 'flex', gap: '8px', marginBottom: '14px' },
  tabActive: { flex: 1, padding: '9px', backgroundColor: '#0A2240', color: '#F2A900', border: 'none', fontWeight: 'bold', borderRadius: '5px', cursor: 'pointer', fontSize: '13px' },
  tabInactive: { flex: 1, padding: '9px', backgroundColor: '#e2e8f0', color: '#475569', border: 'none', fontWeight: 'bold', borderRadius: '5px', cursor: 'pointer', fontSize: '13px' },
  form: { display: 'flex', flexDirection: 'column', gap: '10px' },
  group: { display: 'flex', flexDirection: 'column', gap: '3px', textAlign: 'left' },
  label: { fontSize: '11px', fontWeight: '700', color: '#0A2240' },
  input: { padding: '9px 11px', borderRadius: '5px', border: '1.5px solid #cbd5e1', fontSize: '13px', outline: 'none', width: '100%', boxSizing: 'border-box' },
  btnToggle: { background: 'none', border: 'none', color: '#2563eb', fontSize: '11px', fontWeight: '700', cursor: 'pointer' },
  btnSubmit: { marginTop: '4px', padding: '11px', backgroundColor: '#F2A900', color: '#0A2240', border: 'none', borderRadius: '5px', fontWeight: '800', fontSize: '13px', cursor: 'pointer' },
  demo: { marginTop: '14px', padding: '8px', backgroundColor: '#f8fafc', borderRadius: '5px', border: '1px dashed #cbd5e1', fontSize: '11px', color: '#475569', textAlign: 'center' },
  avatar: { width: '50px', height: '50px', borderRadius: '50%', backgroundColor: '#0A2240', color: '#F2A900', fontSize: '20px', fontWeight: 'bold', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' },
  pillRow: { display: 'flex', justifyContent: 'center', gap: '6px', flexWrap: 'wrap', marginBottom: '14px' },
  pillGreen: { backgroundColor: '#dcfce7', color: '#166534', padding: '3px 8px', borderRadius: '20px', fontSize: '11px', fontWeight: '600' },
  pillBlue: { backgroundColor: '#eff6ff', color: '#1d4ed8', padding: '3px 8px', borderRadius: '20px', fontSize: '11px', fontWeight: '600' },
  pillAmber: { backgroundColor: '#fef3c7', color: '#b45309', padding: '3px 8px', borderRadius: '20px', fontSize: '11px', fontWeight: '600' },
  actionList: { display: 'flex', flexDirection: 'column', gap: '6px', marginBottom: '14px' },
  btnAction: { padding: '9px', borderRadius: '5px', backgroundColor: '#0A2240', color: '#F2A900', border: 'none', fontWeight: 'bold', fontSize: '12px', cursor: 'pointer' },
  btnLogout: { width: '100%', padding: '9px', backgroundColor: '#fee2e2', color: '#991b1b', border: '1px solid #f87171', borderRadius: '5px', fontWeight: 'bold', fontSize: '12px', cursor: 'pointer' }
};
