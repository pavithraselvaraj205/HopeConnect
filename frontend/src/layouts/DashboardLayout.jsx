import React, { useContext } from 'react';
import { Link, NavLink, useNavigate, Outlet } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { NotificationContext } from '../context/NotificationContext';
import {
  LayoutDashboard,
  Users,
  CheckSquare,
  List,
  Award,
  Bell,
  User as UserIcon,
  LogOut,
  Heart,
  PlusCircle,
  History,
  Search
} from 'lucide-react';

const DashboardLayout = () => {
  const { user, logout, isAdmin, isBeneficiary, isSupporter } = useAuth();
  const { unreadCount } = useContext(NotificationContext) || { unreadCount: 0 };
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50">
      <aside className="hidden w-64 flex-shrink-0 border-r border-slate-200 bg-white md:flex md:flex-col">
        <div className="flex h-16 items-center px-6 border-b border-slate-200 bg-white">
          <Link to="/" className="flex items-center space-x-2 text-primary-600">
            <Heart className="h-6 w-6 fill-current" />
            <span className="text-lg font-bold tracking-tight text-slate-900">
              Hope<span className="text-primary-600">Connect</span>
            </span>
          </Link>
        </div>

        <nav className="flex-1 space-y-1 px-4 py-4 overflow-y-auto">
          <NavLink
            to="/dashboard"
            end
            className={({ isActive }) =>
              `flex items-center space-x-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-primary-50 text-primary-600'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-950'
              }`
            }
          >
            <LayoutDashboard className="h-5 w-5" />
            <span>Dashboard</span>
          </NavLink>

          {isAdmin && (
            <>
              <NavLink
                to="/admin/users"
                className={({ isActive }) =>
                  `flex items-center space-x-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-primary-50 text-primary-600'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-950'
                  }`
                }
              >
                <Users className="h-5 w-5" />
                <span>Verify Users</span>
              </NavLink>
              <NavLink
                to="/admin/requests"
                className={({ isActive }) =>
                  `flex items-center space-x-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-primary-50 text-primary-600'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-950'
                  }`
                }
              >
                <CheckSquare className="h-5 w-5" />
                <span>Verify Requests</span>
              </NavLink>
              <NavLink
                to="/admin/categories"
                className={({ isActive }) =>
                  `flex items-center space-x-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-primary-50 text-primary-600'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-950'
                  }`
                }
              >
                <List className="h-5 w-5" />
                <span>Categories</span>
              </NavLink>
              <NavLink
                to="/admin/stories"
                className={({ isActive }) =>
                  `flex items-center space-x-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-primary-50 text-primary-600'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-950'
                  }`
                }
              >
                <Award className="h-5 w-5" />
                <span>Success Stories</span>
              </NavLink>
            </>
          )}

          {isBeneficiary && (
            <>
              <NavLink
                to="/requests/create"
                className={({ isActive }) =>
                  `flex items-center space-x-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-primary-50 text-primary-600'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-950'
                  }`
                }
              >
                <PlusCircle className="h-5 w-5" />
                <span>Create Request</span>
              </NavLink>
            </>
          )}

          {isSupporter && (
            <>
              <NavLink
                to="/supporter/browse"
                className={({ isActive }) =>
                  `flex items-center space-x-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-primary-50 text-primary-600'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-950'
                  }`
                }
              >
                <Search className="h-5 w-5" />
                <span>Browse Requests</span>
              </NavLink>
              <NavLink
                to="/supporter/history"
                className={({ isActive }) =>
                  `flex items-center space-x-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-primary-50 text-primary-600'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-950'
                  }`
                }
              >
                <History className="h-5 w-5" />
                <span>My Contributions</span>
              </NavLink>
            </>
          )}

          <NavLink
            to="/profile"
            className={({ isActive }) =>
              `flex items-center space-x-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-primary-50 text-primary-600'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-950'
              }`
            }
          >
            <UserIcon className="h-5 w-5" />
            <span>Profile</span>
          </NavLink>
          <NavLink
            to="/notifications"
            className={({ isActive }) =>
              `flex items-center space-x-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-primary-50 text-primary-600'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-950'
              }`
            }
          >
            <div className="relative">
              <Bell className="h-5 w-5" />
              {unreadCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-semibold text-white">
                  {unreadCount}
                </span>
              )}
            </div>
            <span>Notifications</span>
          </NavLink>
        </nav>

        <div className="border-t border-slate-200 p-4 bg-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3 min-w-0">
              <div className="h-9 w-9 flex-shrink-0 rounded-full bg-slate-100 flex items-center justify-center font-bold text-primary-600">
                {user?.name ? user.name[0].toUpperCase() : 'U'}
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-slate-900">{user?.name || 'User'}</p>
                <p className="truncate text-xs text-slate-500">{user?.email}</p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              title="Logout"
              className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-red-600"
            >
              <LogOut className="h-5 w-5" />
            </button>
          </div>
        </div>
      </aside>

      <div className="flex flex-1 flex-col overflow-hidden">
        <header className="flex h-16 items-center justify-between border-b border-slate-200 bg-white px-6">
          <div className="flex md:hidden items-center space-x-2 text-primary-600">
            <Heart className="h-6 w-6 fill-current" />
            <span className="text-lg font-bold text-slate-900">HopeConnect</span>
          </div>

          <div className="hidden md:block">
            <h1 className="text-lg font-semibold text-slate-900">
              Welcome back, <span className="text-primary-600">{user?.name}</span>!
            </h1>
          </div>

          <div className="flex items-center space-x-4">
            <Link to="/notifications" className="relative p-1 text-slate-500 hover:text-slate-900 transition-colors">
              <Bell className="h-6 w-6" />
              {unreadCount > 0 && (
                <span className="absolute top-0.5 right-0.5 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-red-500 text-[10px] font-semibold text-white">
                  {unreadCount}
                </span>
              )}
            </Link>

            <button
              onClick={handleLogout}
              className="md:hidden flex items-center rounded-lg p-1 text-slate-500 hover:text-slate-900"
            >
              <LogOut className="h-6 w-6" />
            </button>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto bg-slate-50 p-6 md:p-8">
          <div className="mx-auto max-w-6xl">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
