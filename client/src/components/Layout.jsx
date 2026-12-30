import { NavLink, Outlet } from 'react-router-dom';
import { BookOpen, CheckSquare, Library, ChartNoAxesColumn, Shield, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const baseLinks = [
  ['/', 'Learn', BookOpen],
  ['/library', 'Library', Library],
  ['/subjects', 'Subjects', Library],
  ['/practice', 'Practice', CheckSquare],
  ['/progress', 'My progress', ChartNoAxesColumn]
];

export default function Layout() {
  const { user, signOut } = useAuth();
  const links = user?.role === 'admin'
    ? [...baseLinks, ['/admin', 'Admin', Shield]]
    : baseLinks;
  const mobileLinks = user?.role === 'admin'
    ? [['/', 'Learn', BookOpen], ['/library', 'Library', Library], ['/practice', 'Practice', CheckSquare], ['/progress', 'Progress', ChartNoAxesColumn], ['/admin', 'Admin', Shield]]
    : [['/', 'Learn', BookOpen], ['/library', 'Library', Library], ['/practice', 'Practice', CheckSquare], ['/progress', 'Progress', ChartNoAxesColumn]];

  return (
    <div className="app-shell">
      <header className="topbar">
        <NavLink to="/" className="brand">
          <span className="brand-mark">प</span>
          <span><b>PATHSHALA</b><small>BPSC · FULL LIBRARY</small></span>
        </NavLink>
        <div className="topbar-right">
          {user ? (
            <>
              {user.role === 'admin' && <span className="role-badge">ADMIN</span>}
              <span className="user-name">{user.name}</span>
              <button className="icon-button" title="Sign out" onClick={signOut}><LogOut size={17} /></button>
            </>
          ) : <NavLink className="text-link" to="/login">Sign in</NavLink>}
        </div>
      </header>
      <nav className="desktop-nav">
        {links.map(([to, label, Icon]) => (
          <NavLink key={to} to={to} end={to === '/'}><Icon size={16} />{label}</NavLink>
        ))}
      </nav>
      <main className="main-content"><Outlet /></main>
      <nav className={`mobile-nav ${mobileLinks.length === 5 ? 'five-items' : ''}`}>
        {mobileLinks.map(([to, label, Icon]) => (
          <NavLink key={to} to={to} end={to === '/'}><Icon size={19} /><span>{label}</span></NavLink>
        ))}
      </nav>
    </div>
  );
}
