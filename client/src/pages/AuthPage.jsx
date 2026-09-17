import { useState, useEffect } from 'react';

// Default initial accounts seeded if none exist in localStorage
const DEFAULT_ACCOUNTS = [
  {
    name: 'Ruthick K',
    email: 'ruthick@rvu.edu.in',
    password: 'password123',
    rollNo: 'RVU24BTECH001',
    dept: 'School of Computer Science & Engineering',
    cgpa: '9.2',
    attendance: '94%'
  },
  {
    name: 'Sample Student',
    email: 'student@rvu.edu.in',
    password: 'password123',
    rollNo: 'RVU24BTECH042',
    dept: 'School of Computer Science & Engineering',
    cgpa: '8.8',
    attendance: '91%'
  }
];

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  });
  const [message, setMessage] = useState({ type: '', text: '' });
  const [currentUser, setCurrentUser] = useState(null);

  // Initialize accounts from localStorage or seed defaults
  useEffect(() => {
    const existing = localStorage.getItem('rvu_student_accounts');
    if (!existing) {
      localStorage.setItem('rvu_student_accounts', JSON.stringify(DEFAULT_ACCOUNTS));
    }

    // Check if user is already logged in in current session
    const active = localStorage.getItem('rvu_current_user');
    if (active) {
      try {
        setCurrentUser(JSON.parse(active));
      } catch {
        localStorage.removeItem('rvu_current_user');
      }
    }

    // Read initial hash (#register or #login)
    const hash = window.location.hash;
    if (hash === '#register') {
      setIsLogin(false);
    } else {
      setIsLogin(true);
    }

    const handleHash = () => {
      if (window.location.hash === '#register') setIsLogin(false);
      if (window.location.hash === '#login') setIsLogin(true);
    };

    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    // Clear alerts on type
    if (message.text) setMessage({ type: '', text: '' });
  };

  // Switch tabs cleanly
  const switchTab = (toLogin) => {
    setIsLogin(toLogin);
    setMessage({ type: '', text: '' });
    window.location.hash = toLogin ? '#login' : '#register';
  };

  // Handle Account Registration
  const handleRegister = (e) => {
    e.preventDefault();
    const cleanName = formData.name.trim();
    const cleanEmail = formData.email.trim().toLowerCase();
    const cleanPassword = formData.password;

    if (!cleanName) {
      setMessage({ type: 'error', text: 'Please enter your full name.' });
      return;
    }

    if (!cleanEmail.includes('@')) {
      setMessage({ type: 'error', text: 'Please enter a valid email address (e.g. name@rvu.edu.in).' });
      return;
    }

    if (cleanPassword.length < 4) {
      setMessage({ type: 'error', text: 'Password must be at least 4 characters long.' });
      return;
    }

    // Retrieve accounts
    let accounts = [];
    try {
      accounts = JSON.parse(localStorage.getItem('rvu_student_accounts') || '[]');
    } catch {
      accounts = [];
    }

    // Check if email is already registered
    const exists = accounts.find((acc) => acc.email.toLowerCase() === cleanEmail);
    if (exists) {
      setMessage({
        type: 'error',
        text: `An account with ${cleanEmail} already exists! Please log in instead.`
      });
      return;
    }

    // Generate unique student roll number
    const randomSuffix = Math.floor(100 + Math.random() * 900);
    const newStudent = {
      name: cleanName,
      email: cleanEmail,
      password: cleanPassword,
      rollNo: `RVU26BTECH${randomSuffix}`,
      dept: 'School of Computer Science & Engineering',
      cgpa: '8.5',
      attendance: '90%'
    };

    accounts.push(newStudent);
    localStorage.setItem('rvu_student_accounts', JSON.stringify(accounts));

    setMessage({
      type: 'success',
      text: `🎉 Student account created successfully for ${cleanName}! You can now login.`
    });

    // Reset form and switch to login tab
    setFormData({ name: '', email: cleanEmail, password: '' });
    setTimeout(() => {
      setIsLogin(true);
      window.location.hash = '#login';
    }, 1500);
  };

  // Handle Login
  const handleLogin = (e) => {
    e.preventDefault();
    const cleanEmail = formData.email.trim().toLowerCase();
    const cleanPassword = formData.password;

    let accounts = [];
    try {
      accounts = JSON.parse(localStorage.getItem('rvu_student_accounts') || '[]');
    } catch {
      accounts = [];
    }

    const matched = accounts.find(
      (acc) => acc.email.toLowerCase() === cleanEmail && acc.password === cleanPassword
    );

    if (!matched) {
      setMessage({
        type: 'error',
        text: 'Invalid email or password. Please verify or register a new account.'
      });
      return;
    }

    // Login successful
    setCurrentUser(matched);
    localStorage.setItem('rvu_current_user', JSON.stringify(matched));
    setMessage({ type: 'success', text: `Welcome back, ${matched.name}!` });
  };

  // Handle Logout
  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('rvu_current_user');
    setFormData({ name: '', email: '', password: '' });
    setMessage({ type: 'info', text: 'You have been signed out successfully.' });
    setIsLogin(true);
    window.location.hash = '#login';
  };

  // -------------------------------------------------------------
  // IF USER IS LOGGED IN -> SHOW STUDENT DASHBOARD
  // -------------------------------------------------------------
  if (currentUser) {
    return (
      <div style={pageStyles.pageContainer}>
        {/* Navigation Bar */}
        <header style={pageStyles.navBar}>
          <div style={pageStyles.brandGroup}>
            <div style={pageStyles.brandBadge}>RV</div>
            <div>
              <div style={pageStyles.brandName}>RV UNIVERSITY</div>
              <div style={pageStyles.brandSub}>Student Portal Dashboard</div>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '12px' }}>
            <a href="index.html" style={pageStyles.homeBtn}>
              ← Campus Home
            </a>
            <button onClick={handleLogout} style={pageStyles.logoutBtn}>
              Sign Out
            </button>
          </div>
        </header>

        {/* Dashboard Content */}
        <main style={pageStyles.dashboardWrapper}>
          {/* Welcome Banner */}
          <div style={pageStyles.welcomeBanner}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
              <div style={pageStyles.avatarCircle}>
                {currentUser.name.charAt(0).toUpperCase()}
              </div>
              <div>
                <h1 style={pageStyles.studentName}>Welcome, {currentUser.name}!</h1>
                <p style={pageStyles.studentMeta}>
                  Roll No: <strong>{currentUser.rollNo}</strong> &bull; {currentUser.dept}
                </p>
                <p style={pageStyles.studentEmail}>
                  Official Email: <strong>{currentUser.email}</strong>
                </p>
              </div>
            </div>
            <span style={pageStyles.activeBadge}>● Active Student Status</span>
          </div>

          {/* Quick Stats Grid */}
          <div style={pageStyles.statsGrid}>
            <div style={pageStyles.statCard}>
              <div style={pageStyles.statLabel}>Current Attendance</div>
              <div style={{ ...pageStyles.statValue, color: '#16a34a' }}>
                {currentUser.attendance || '92%'}
              </div>
              <div style={pageStyles.statFoot}>Eligible for examinations</div>
            </div>

            <div style={pageStyles.statCard}>
              <div style={pageStyles.statLabel}>Cumulative GPA</div>
              <div style={{ ...pageStyles.statValue, color: '#0A2240' }}>
                {currentUser.cgpa || '8.8'} / 10.0
              </div>
              <div style={pageStyles.statFoot}>Ranked in Top 10%</div>
            </div>

            <div style={pageStyles.statCard}>
              <div style={pageStyles.statLabel}>Pending Assignments</div>
              <div style={{ ...pageStyles.statValue, color: '#d97706' }}>2 Due</div>
              <div style={pageStyles.statFoot}>CS3301 Full Stack Project</div>
            </div>

            <div style={pageStyles.statCard}>
              <div style={pageStyles.statLabel}>Semester</div>
              <div style={{ ...pageStyles.statValue, color: '#2563eb' }}>VI Sem</div>
              <div style={pageStyles.statFoot}>B.Tech CSE (2024-2028)</div>
            </div>
          </div>

          {/* Quick Action Cards */}
          <h2 style={pageStyles.sectionHeading}>Quick Student Actions</h2>
          <div style={pageStyles.actionsGrid}>
            <div style={pageStyles.actionCard}>
              <div style={pageStyles.actionIcon}>📢</div>
              <h3 style={pageStyles.actionTitle}>Campus Notices</h3>
              <p style={pageStyles.actionDesc}>
                View real-time notices on upcoming exams, hackathons, and guest lectures.
              </p>
              <a href="index.html#roles" style={pageStyles.actionLink}>
                View Notices ➔
              </a>
            </div>

            <div style={pageStyles.actionCard}>
              <div style={pageStyles.actionIcon}>📝</div>
              <h3 style={pageStyles.actionTitle}>Submit Assignments</h3>
              <p style={pageStyles.actionDesc}>
                Upload laboratory source code and reports for Full Stack Development.
              </p>
              <button
                style={pageStyles.actionBtn}
                onClick={() => alert(`Assignment portal active for ${currentUser.name}.`)}
              >
                Upload Assignment
              </button>
            </div>

            <div style={pageStyles.actionCard}>
              <div style={pageStyles.actionIcon}>📅</div>
              <h3 style={pageStyles.actionTitle}>Class Timetable</h3>
              <p style={pageStyles.actionDesc}>
                Check your weekly course schedule and lecture hall allocations.
              </p>
              <button
                style={pageStyles.actionBtn}
                onClick={() => alert('Timetable: Monday-Friday 9:00 AM - 4:30 PM (CS Block).')}
              >
                View Timetable
              </button>
            </div>
          </div>
        </main>
      </div>
    );
  }

  // -------------------------------------------------------------
  // UNIQUE LOGIN & REGISTRATION PAGE VIEW
  // -------------------------------------------------------------
  return (
    <div style={pageStyles.pageContainer}>
      {/* Top Header Bar */}
      <header style={pageStyles.navBar}>
        <div style={pageStyles.brandGroup}>
          <div style={pageStyles.brandBadge}>RV</div>
          <div>
            <div style={pageStyles.brandName}>RV UNIVERSITY</div>
            <div style={pageStyles.brandSub}>School of Computer Science & Engineering</div>
          </div>
        </div>
        <a href="index.html" style={pageStyles.homeBtn}>
          ← Back to Campus Portal
        </a>
      </header>

      {/* Main Authentication Section */}
      <div style={pageStyles.authSectionWrapper}>
        <div style={pageStyles.card}>
          {/* Card Header */}
          <div style={pageStyles.cardHeader}>
            <div style={pageStyles.portalBadge}>OFFICIAL STUDENT PORTAL</div>
            <h1 style={pageStyles.headerTitle}>RV UNIVERSITY</h1>
            <p style={pageStyles.headerSubtitle}>Excellence in Education &bull; Bengaluru</p>
          </div>

          <h2 style={pageStyles.formHeading}>
            {isLogin ? 'Student Sign In' : 'Create Student Account'}
          </h2>
          <p style={pageStyles.formSubtext}>
            {isLogin
              ? 'Enter your college email & password to access your dashboard'
              : 'Fill in your name, college email, and password to register'}
          </p>

          {/* Toggle Tabs */}
          <div style={pageStyles.tabGroup}>
            <button
              type="button"
              style={isLogin ? pageStyles.tabActive : pageStyles.tabInactive}
              onClick={() => switchTab(true)}
            >
              Sign In
            </button>
            <button
              type="button"
              style={!isLogin ? pageStyles.tabActive : pageStyles.tabInactive}
              onClick={() => switchTab(false)}
            >
              Create Account
            </button>
          </div>

          {/* Notification Messages */}
          {message.text && (
            <div
              style={{
                ...pageStyles.alertBox,
                backgroundColor: message.type === 'error' ? '#fee2e2' : '#dcfce7',
                color: message.type === 'error' ? '#991b1b' : '#166534',
                borderColor: message.type === 'error' ? '#f87171' : '#86efac'
              }}
            >
              {message.text}
            </div>
          )}

          {/* Form */}
          <form onSubmit={isLogin ? handleLogin : handleRegister} style={pageStyles.form}>
            {/* Full Name field (Only in Registration Mode) */}
            {!isLogin && (
              <div style={pageStyles.inputGroup}>
                <label style={pageStyles.label}>Student Full Name *</label>
                <input
                  type="text"
                  name="name"
                  placeholder="e.g. Ruthick Kumar"
                  value={formData.name}
                  onChange={handleChange}
                  style={pageStyles.input}
                  required
                />
              </div>
            )}

            {/* College Email ID */}
            <div style={pageStyles.inputGroup}>
              <label style={pageStyles.label}>College Email ID *</label>
              <input
                type="email"
                name="email"
                placeholder="e.g. yourname@rvu.edu.in"
                value={formData.email}
                onChange={handleChange}
                style={pageStyles.input}
                required
              />
              <span style={pageStyles.hint}>
                Any valid email is accepted (e.g. student@rvu.edu.in)
              </span>
            </div>

            {/* Password */}
            <div style={pageStyles.inputGroup}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <label style={pageStyles.label}>Password *</label>
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  style={pageStyles.showPassBtn}
                >
                  {showPassword ? 'Hide 👁️' : 'Show 👁️'}
                </button>
              </div>
              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                placeholder="Enter password (min 4 chars)"
                value={formData.password}
                onChange={handleChange}
                style={pageStyles.input}
                required
              />
            </div>

            {/* Submit Button */}
            <button type="submit" style={pageStyles.submitBtn}>
              {isLogin ? 'Sign In to Student Portal ➔' : 'Create Student Account ➔'}
            </button>
          </form>

          {/* Footer toggle note */}
          <div style={pageStyles.cardFooter}>
            {isLogin ? (
              <p>
                Don't have an account yet?{' '}
                <button
                  type="button"
                  onClick={() => switchTab(false)}
                  style={pageStyles.linkBtn}
                >
                  Register here
                </button>
              </p>
            ) : (
              <p>
                Already have a registered account?{' '}
                <button
                  type="button"
                  onClick={() => switchTab(true)}
                  style={pageStyles.linkBtn}
                >
                  Sign In
                </button>
              </p>
            )}
          </div>

          {/* Quick Demo Credentials Info */}
          <div style={pageStyles.demoCredentials}>
            <span style={{ fontWeight: 'bold' }}>💡 Quick Demo Student Login:</span>
            <div>Email: <code>student@rvu.edu.in</code></div>
            <div>Password: <code>password123</code></div>
            <span style={{ fontSize: '11px', color: '#64748b' }}>
              (Or create your own unique account above!)
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

// -------------------------------------------------------------
// STYLES OBJECT (RV University Brand: Navy #0A2240, Gold #F2A900)
// -------------------------------------------------------------
const pageStyles = {
  pageContainer: {
    minHeight: '100vh',
    backgroundColor: '#f1f5f9',
    display: 'flex',
    flexDirection: 'column',
    fontFamily: "'Segoe UI', -apple-system, BlinkMacSystemFont, Roboto, sans-serif",
    color: '#1e293b'
  },
  navBar: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '14px 32px',
    backgroundColor: '#0A2240',
    boxShadow: '0 2px 8px rgba(0,0,0,0.2)'
  },
  brandGroup: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px'
  },
  brandBadge: {
    backgroundColor: '#F2A900',
    color: '#0A2240',
    fontWeight: '900',
    fontSize: '18px',
    width: '40px',
    height: '40px',
    borderRadius: '6px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    letterSpacing: '1px'
  },
  brandName: {
    color: '#F2A900',
    fontWeight: '800',
    fontSize: '18px',
    letterSpacing: '1px'
  },
  brandSub: {
    color: '#cbd5e1',
    fontSize: '12px'
  },
  homeBtn: {
    padding: '8px 16px',
    borderRadius: '6px',
    backgroundColor: 'transparent',
    border: '1.5px solid #F2A900',
    color: '#F2A900',
    textDecoration: 'none',
    fontWeight: '700',
    fontSize: '14px',
    display: 'inline-flex',
    alignItems: 'center',
    transition: 'all 0.2s'
  },
  logoutBtn: {
    padding: '8px 16px',
    borderRadius: '6px',
    backgroundColor: '#dc2626',
    border: 'none',
    color: '#ffffff',
    fontWeight: '700',
    fontSize: '14px',
    cursor: 'pointer'
  },
  authSectionWrapper: {
    flex: 1,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '40px 20px',
    background: 'linear-gradient(135deg, #0A2240 0%, #16365f 50%, #f1f5f9 100%)'
  },
  card: {
    width: '100%',
    maxWidth: '460px',
    backgroundColor: '#ffffff',
    borderRadius: '12px',
    boxShadow: '0 12px 35px rgba(10, 34, 64, 0.25)',
    padding: '36px',
    boxSizing: 'border-box'
  },
  cardHeader: {
    backgroundColor: '#0A2240',
    padding: '16px',
    borderRadius: '8px',
    textAlign: 'center',
    marginBottom: '20px'
  },
  portalBadge: {
    display: 'inline-block',
    backgroundColor: 'rgba(242, 169, 0, 0.2)',
    color: '#F2A900',
    border: '1px solid #F2A900',
    borderRadius: '20px',
    padding: '2px 10px',
    fontSize: '10px',
    fontWeight: '800',
    letterSpacing: '1px',
    marginBottom: '8px'
  },
  headerTitle: {
    color: '#F2A900',
    margin: 0,
    fontSize: '22px',
    fontWeight: '800',
    letterSpacing: '1.5px'
  },
  headerSubtitle: {
    color: '#ffffff',
    margin: '4px 0 0',
    fontSize: '12px'
  },
  formHeading: {
    color: '#0A2240',
    fontSize: '20px',
    fontWeight: '800',
    margin: '0 0 4px',
    textAlign: 'center'
  },
  formSubtext: {
    color: '#64748b',
    fontSize: '13px',
    margin: '0 0 20px',
    textAlign: 'center'
  },
  tabGroup: {
    display: 'flex',
    gap: '10px',
    marginBottom: '22px'
  },
  tabActive: {
    flex: 1,
    padding: '11px',
    backgroundColor: '#0A2240',
    color: '#F2A900',
    border: 'none',
    fontWeight: 'bold',
    fontSize: '14px',
    borderRadius: '6px',
    cursor: 'pointer'
  },
  tabInactive: {
    flex: 1,
    padding: '11px',
    backgroundColor: '#e2e8f0',
    color: '#475569',
    border: 'none',
    fontWeight: 'bold',
    fontSize: '14px',
    borderRadius: '6px',
    cursor: 'pointer'
  },
  alertBox: {
    padding: '10px 14px',
    borderRadius: '6px',
    border: '1px solid',
    fontSize: '13px',
    marginBottom: '16px',
    lineHeight: '1.4'
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px'
  },
  inputGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
    textAlign: 'left'
  },
  label: {
    fontSize: '13px',
    fontWeight: '700',
    color: '#0A2240'
  },
  input: {
    padding: '12px 14px',
    borderRadius: '6px',
    border: '1.5px solid #cbd5e1',
    fontSize: '14px',
    outline: 'none',
    boxSizing: 'border-box',
    width: '100%',
    transition: 'border-color 0.2s'
  },
  hint: {
    fontSize: '11px',
    color: '#94a3b8'
  },
  showPassBtn: {
    background: 'none',
    border: 'none',
    color: '#2563eb',
    fontSize: '11px',
    fontWeight: '600',
    cursor: 'pointer',
    padding: 0
  },
  submitBtn: {
    marginTop: '6px',
    padding: '14px',
    backgroundColor: '#F2A900',
    color: '#0A2240',
    border: 'none',
    borderRadius: '6px',
    fontWeight: '800',
    fontSize: '15px',
    cursor: 'pointer',
    boxShadow: '0 4px 10px rgba(242, 169, 0, 0.35)',
    transition: 'transform 0.15s'
  },
  cardFooter: {
    marginTop: '20px',
    textAlign: 'center',
    fontSize: '13px',
    color: '#64748b'
  },
  linkBtn: {
    background: 'none',
    border: 'none',
    color: '#0A2240',
    fontWeight: '800',
    cursor: 'pointer',
    textDecoration: 'underline',
    padding: 0
  },
  demoCredentials: {
    marginTop: '22px',
    padding: '12px',
    backgroundColor: '#f8fafc',
    borderRadius: '6px',
    border: '1px dashed #cbd5e1',
    fontSize: '12px',
    color: '#334155',
    lineHeight: '1.6',
    textAlign: 'center'
  },

  // Dashboard Styles
  dashboardWrapper: {
    maxWidth: '1100px',
    width: '100%',
    margin: '30px auto',
    padding: '0 20px',
    boxSizing: 'border-box'
  },
  welcomeBanner: {
    backgroundColor: '#ffffff',
    borderRadius: '12px',
    padding: '24px 30px',
    boxShadow: '0 4px 14px rgba(0,0,0,0.06)',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '20px',
    marginBottom: '26px'
  },
  avatarCircle: {
    width: '64px',
    height: '64px',
    borderRadius: '50%',
    backgroundColor: '#0A2240',
    color: '#F2A900',
    fontSize: '26px',
    fontWeight: '900',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 4px 10px rgba(10,34,64,0.2)'
  },
  studentName: {
    fontSize: '24px',
    fontWeight: '800',
    color: '#0A2240',
    margin: '0 0 4px'
  },
  studentMeta: {
    fontSize: '14px',
    color: '#475569',
    margin: '0 0 2px'
  },
  studentEmail: {
    fontSize: '13px',
    color: '#64748b',
    margin: 0
  },
  activeBadge: {
    backgroundColor: '#dcfce7',
    color: '#166534',
    padding: '6px 14px',
    borderRadius: '20px',
    fontSize: '12px',
    fontWeight: '700'
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
    gap: '18px',
    marginBottom: '32px'
  },
  statCard: {
    backgroundColor: '#ffffff',
    padding: '20px',
    borderRadius: '10px',
    boxShadow: '0 3px 10px rgba(0,0,0,0.05)',
    textAlign: 'center'
  },
  statLabel: {
    fontSize: '12px',
    color: '#64748b',
    textTransform: 'uppercase',
    fontWeight: '700',
    letterSpacing: '0.5px'
  },
  statValue: {
    fontSize: '26px',
    fontWeight: '900',
    margin: '8px 0 4px'
  },
  statFoot: {
    fontSize: '12px',
    color: '#94a3b8'
  },
  sectionHeading: {
    fontSize: '20px',
    fontWeight: '800',
    color: '#0A2240',
    marginBottom: '16px'
  },
  actionsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '20px'
  },
  actionCard: {
    backgroundColor: '#ffffff',
    padding: '26px',
    borderRadius: '10px',
    boxShadow: '0 3px 10px rgba(0,0,0,0.05)',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between'
  },
  actionIcon: {
    fontSize: '34px',
    marginBottom: '10px'
  },
  actionTitle: {
    fontSize: '18px',
    fontWeight: '700',
    color: '#0A2240',
    margin: '0 0 8px'
  },
  actionDesc: {
    fontSize: '13px',
    color: '#64748b',
    lineHeight: '1.5',
    margin: '0 0 16px',
    flexGrow: 1
  },
  actionLink: {
    display: 'inline-block',
    textAlign: 'center',
    padding: '10px',
    borderRadius: '6px',
    backgroundColor: '#0A2240',
    color: '#F2A900',
    textDecoration: 'none',
    fontWeight: '700',
    fontSize: '13px'
  },
  actionBtn: {
    width: '100%',
    padding: '10px',
    borderRadius: '6px',
    backgroundColor: '#0A2240',
    color: '#F2A900',
    border: 'none',
    fontWeight: '700',
    fontSize: '13px',
    cursor: 'pointer'
  }
};
