import { Outlet, NavLink } from 'react-router-dom';
import { LayoutDashboard, Code2, ClipboardCheck, BookOpen, User, LogOut, Sparkles, History } from 'lucide-react';

export function DashboardLayout() {
  const navItems = [
    { path: '/app/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/app/analyze', label: 'JD Analyzer', icon: Sparkles },
    { path: '/app/history', label: 'History', icon: History },
    { path: '/app/practice', label: 'Practice', icon: Code2 },
    { path: '/app/assessments', label: 'Assessments', icon: ClipboardCheck },
    { path: '/app/resources', label: 'Resources', icon: BookOpen },
    { path: '/app/profile', label: 'Profile', icon: User },
  ];

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-foreground/10 flex flex-col">
        {/* Logo */}
        <div className="p-6 border-b border-foreground/10">
          <h2 className="text-xl font-bold text-primary">Placement Prep</h2>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4">
          <ul className="space-y-2">
            {navItems.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ease-in-out ${
                      isActive
                        ? 'bg-primary text-white'
                        : 'text-foreground/70 hover:bg-primary-50 hover:text-primary'
                    }`
                  }
                >
                  <item.icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        {/* Logout */}
        <div className="p-4 border-t border-foreground/10">
          <button className="flex items-center gap-3 px-4 py-3 w-full rounded-lg text-foreground/70 hover:bg-red-50 hover:text-red-600 transition-all duration-200 ease-in-out">
            <LogOut className="w-5 h-5" />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="bg-white border-b border-foreground/10 px-8 py-4 flex items-center justify-between">
          <h1 className="text-xl font-semibold text-foreground">Placement Prep</h1>
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
              <User className="w-5 h-5 text-primary" />
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-8 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
