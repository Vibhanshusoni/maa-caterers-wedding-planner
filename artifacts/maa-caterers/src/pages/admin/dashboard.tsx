import React from 'react';
import { useLocation, Link } from 'wouter';
import { useGetAdminProfile, useAdminLogout, useGetBookingStats } from '@workspace/api-client-react';
import { Button } from '@/components/ui/button';
import { Loader2, LogOut, LayoutDashboard, Calendar, UtensilsCrossed, TrendingUp } from 'lucide-react';
import logoUrl from '@assets/logo_1781533335362.jpeg';

export const AdminLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [, setLocation] = useLocation();
  const { data: profile, isLoading: isProfileLoading, isError } = useGetAdminProfile();
  const logout = useAdminLogout();

  React.useEffect(() => {
    if (isError) {
      setLocation('/admin');
    }
  }, [isError, setLocation]);

  if (isProfileLoading) {
    return <div className="min-h-screen flex items-center justify-center bg-background"><Loader2 className="w-8 h-8 animate-spin text-primary" /></div>;
  }

  if (!profile) return null;

  const handleLogout = async () => {
    await logout.mutateAsync();
    setLocation('/admin');
  };

  return (
    <div className="min-h-screen flex bg-background">
      {/* Sidebar */}
      <aside className="w-64 bg-card border-r border-primary/20 flex flex-col hidden md:flex">
        <div className="p-6 border-b border-border/50 flex flex-col items-center">
          <div className="w-16 h-16 rounded-full border-2 border-primary/50 overflow-hidden mb-3">
            <img src={logoUrl} alt="Logo" className="w-full h-full object-cover" />
          </div>
          <h2 className="font-serif font-bold gold-gradient-text text-lg uppercase tracking-widest text-center">Admin</h2>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          <Link href="/admin/dashboard" className="flex items-center gap-3 px-4 py-3 rounded-lg text-muted-foreground hover:bg-primary/10 hover:text-primary transition-colors">
            <LayoutDashboard className="w-5 h-5" /> Dashboard
          </Link>
          <Link href="/admin/bookings" className="flex items-center gap-3 px-4 py-3 rounded-lg text-muted-foreground hover:bg-primary/10 hover:text-primary transition-colors">
            <Calendar className="w-5 h-5" /> Bookings
          </Link>
          <Link href="/admin/menu" className="flex items-center gap-3 px-4 py-3 rounded-lg text-muted-foreground hover:bg-primary/10 hover:text-primary transition-colors">
            <UtensilsCrossed className="w-5 h-5" /> Menu Management
          </Link>
        </nav>
        <div className="p-4 border-t border-border/50">
          <Button variant="outline" className="w-full justify-start text-destructive hover:bg-destructive/10 hover:text-destructive border-transparent" onClick={handleLogout}>
            <LogOut className="w-4 h-4 mr-2" /> Logout
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        <header className="h-16 border-b border-border/50 flex items-center justify-between px-8 bg-card/50 backdrop-blur">
          <h1 className="font-serif text-xl text-foreground hidden md:block">Welcome, Ravindra Ji</h1>
          {/* Mobile nav trigger could go here */}
        </header>
        <div className="flex-1 overflow-auto p-8 custom-scrollbar">
          {children}
        </div>
      </main>
    </div>
  );
};

export default function Dashboard() {
  const { data: stats, isLoading } = useGetBookingStats();

  if (isLoading) {
    return <AdminLayout><div className="flex justify-center py-12"><Loader2 className="w-8 h-8 animate-spin text-primary" /></div></AdminLayout>;
  }

  return (
    <AdminLayout>
      <div className="max-w-6xl mx-auto space-y-8">
        <h1 className="text-3xl font-serif font-bold text-primary">Dashboard Overview</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-card border border-primary/20 rounded-xl p-6 shadow-lg shadow-primary/5">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <Calendar className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground font-medium uppercase tracking-wider">Total Bookings</p>
                <h3 className="text-3xl font-bold text-foreground">{stats?.total || 0}</h3>
              </div>
            </div>
          </div>
          
          <div className="bg-card border border-border/50 rounded-xl p-6">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 rounded-full bg-yellow-500/10 flex items-center justify-center text-yellow-500">
                <TrendingUp className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground font-medium uppercase tracking-wider">Pending</p>
                <h3 className="text-3xl font-bold text-foreground">{stats?.pending || 0}</h3>
              </div>
            </div>
          </div>

          <div className="bg-card border border-border/50 rounded-xl p-6">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 rounded-full bg-green-500/10 flex items-center justify-center text-green-500">
                <TrendingUp className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground font-medium uppercase tracking-wider">Confirmed</p>
                <h3 className="text-3xl font-bold text-foreground">{stats?.confirmed || 0}</h3>
              </div>
            </div>
          </div>

          <div className="bg-card border border-border/50 rounded-xl p-6">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-500">
                <TrendingUp className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground font-medium uppercase tracking-wider">Completed</p>
                <h3 className="text-3xl font-bold text-foreground">{stats?.completed || 0}</h3>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-card border border-border/50 rounded-xl overflow-hidden">
          <div className="px-6 py-4 border-b border-border/50">
            <h2 className="text-lg font-serif font-bold text-foreground">Recent Bookings</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-border/50 text-sm text-muted-foreground">
                  <th className="p-4 font-medium uppercase tracking-wider">Ref</th>
                  <th className="p-4 font-medium uppercase tracking-wider">Customer</th>
                  <th className="p-4 font-medium uppercase tracking-wider">Event</th>
                  <th className="p-4 font-medium uppercase tracking-wider">Date</th>
                  <th className="p-4 font-medium uppercase tracking-wider">Status</th>
                </tr>
              </thead>
              <tbody>
                {stats?.recentBookings?.map(booking => (
                  <tr key={booking.id} className="border-b border-border/20 hover:bg-muted/30">
                    <td className="p-4 text-primary font-mono text-sm">{booking.refNumber}</td>
                    <td className="p-4">{booking.customerName}</td>
                    <td className="p-4">{booking.functionType}</td>
                    <td className="p-4">{booking.eventDate}</td>
                    <td className="p-4">
                      <span className={`px-2 py-1 rounded text-xs font-bold uppercase tracking-wider ${
                        booking.status === 'pending' ? 'bg-yellow-500/20 text-yellow-500' :
                        booking.status === 'confirmed' ? 'bg-green-500/20 text-green-500' :
                        booking.status === 'completed' ? 'bg-blue-500/20 text-blue-500' :
                        'bg-red-500/20 text-red-500'
                      }`}>
                        {booking.status}
                      </span>
                    </td>
                  </tr>
                ))}
                {(!stats?.recentBookings || stats.recentBookings.length === 0) && (
                  <tr>
                    <td colSpan={5} className="p-8 text-center text-muted-foreground">No recent bookings found.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
