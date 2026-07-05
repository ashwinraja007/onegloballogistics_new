import { NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, LogOut, Info } from 'lucide-react';
import logo from '/ogl-logo.png';

const Sidebar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated');
    navigate('/admin/login');
  };

  const navLinkClasses = ({ isActive }: { isActive: boolean }) =>
    `flex items-center px-4 py-2.5 text-sm font-medium rounded-lg transition-colors ${
      isActive
        ? 'bg-brand-navy text-white'
        : 'text-gray-600 hover:bg-gray-200'
    }`;

  return (
    <aside className="w-64 flex-shrink-0 bg-gray-100 border-r p-4 flex flex-col">
      <div className="flex items-center gap-3 px-2 mb-8">
        <img src="/ogl-logo.png" alt="Logo" className="h-10 w-auto" />
        <span className="text-xl font-bold text-brand-navy">Admin</span>
      </div>
      <nav className="flex-grow space-y-2">
        <NavLink to="/admin/dashboard" className={navLinkClasses}>
          <LayoutDashboard className="h-5 w-5 mr-3" />
          Dashboard
        </NavLink>
        {/* Add other admin links here */}
      </nav>
      <div>
        <button onClick={handleLogout} className="flex items-center w-full px-4 py-2.5 text-sm font-medium rounded-lg text-gray-600 hover:bg-gray-200">
          <LogOut className="h-5 w-5 mr-3" />
          Logout
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;