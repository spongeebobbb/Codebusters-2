import { NavLink } from "react-router-dom";
import { Home, List, Users, Wrench, Settings, ClipboardList, MessageSquare } from "lucide-react";

const NavItem = ({ to, icon, children }) => {
  const Icon = icon;
  return (
    <NavLink
      to={to}
      end // Use 'end' to prevent parent routes from staying active
      className={({ isActive }) =>
        `flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary ${
          isActive && "bg-muted text-primary"
        }`
      }
    >
      <Icon className="h-4 w-4" />
      {children}
    </NavLink>
  );
};

export function Sidebar({ userRole }) {
  const renderNavItems = () => {
    switch (userRole) {
      case 'Administrator':
        return (
          <>
            <NavItem to="/" icon={Home}>Dashboard</NavItem>
            <NavItem to="/service-requests" icon={List}>All Requests</NavItem>
            <NavItem to="/technicians" icon={Wrench}>Technicians</NavItem>
            <NavItem to="/users" icon={Users}>Users</NavItem>
            <NavItem to="/chat" icon={MessageSquare}>Chat</NavItem>
          </>
        );
      case 'Technician':
        return (
          <>
            <NavItem to="/" icon={ClipboardList}>My Jobs</NavItem>
            <NavItem to="/chat" icon={MessageSquare}>Chat</NavItem>
            <NavItem to="/profile" icon={Users}>My Profile</NavItem>
            <NavItem to="/settings" icon={Settings}>Settings</NavItem>
          </>
        );
      case 'User':
      default:
        return (
          <>
            <NavItem to="/" icon={List}>My Requests</NavItem>
            <NavItem to="/chat" icon={MessageSquare}>Chat</NavItem>
            <NavItem to="/profile" icon={Users}>My Profile</NavItem>
            <NavItem to="/settings" icon={Settings}>Settings</NavItem>
          </>
        );
    }
  };

  return (
    <aside className="fixed inset-y-0 left-0 z-10 hidden w-60 flex-col border-r bg-background sm:flex">
      <div className="flex h-16 shrink-0 items-center border-b px-6">
        <NavLink to="/" className="flex items-center gap-2 font-semibold">
          <Wrench className="h-6 w-6" />
          <span>Servisto</span>
        </NavLink>
      </div>
      <nav className="flex flex-col gap-2 p-4">
        {renderNavItems()}
      </nav>
    </aside>
  );
}