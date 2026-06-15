import React, { useState } from 'react';
import { useListBookings, useUpdateBooking } from '@workspace/api-client-react';
import { AdminLayout } from './dashboard';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Loader2, Search } from 'lucide-react';
import { Input } from '@/components/ui/input';

export default function ManageBookings() {
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [page, setPage] = useState(1);
  
  const { data, isLoading, refetch } = useListBookings({ 
    status: statusFilter === 'all' ? undefined : statusFilter,
    page,
    limit: 20
  });

  const updateBooking = useUpdateBooking();

  const handleStatusUpdate = async (id: number, status: 'pending'|'confirmed'|'completed'|'rejected') => {
    await updateBooking.mutateAsync({ id, data: { status } });
    refetch();
  };

  return (
    <AdminLayout>
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <h1 className="text-3xl font-serif font-bold text-primary">Manage Bookings</h1>
          
          <div className="flex items-center gap-4">
            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input placeholder="Search Ref or Name..." className="pl-9 bg-card border-border/50" />
            </div>
            <Select value={statusFilter} onValueChange={(v) => { setStatusFilter(v); setPage(1); }}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Filter Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="confirmed">Confirmed</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
                <SelectItem value="rejected">Rejected</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="bg-card border border-border/50 rounded-xl overflow-hidden shadow-lg">
          <div className="overflow-x-auto">
            {isLoading ? (
              <div className="flex justify-center py-12"><Loader2 className="w-8 h-8 animate-spin text-primary" /></div>
            ) : (
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-border/50 text-sm text-muted-foreground bg-muted/20">
                    <th className="p-4 font-medium uppercase tracking-wider">Ref / Date</th>
                    <th className="p-4 font-medium uppercase tracking-wider">Customer</th>
                    <th className="p-4 font-medium uppercase tracking-wider">Event Details</th>
                    <th className="p-4 font-medium uppercase tracking-wider">Status</th>
                    <th className="p-4 font-medium uppercase tracking-wider text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {data?.bookings?.map(booking => (
                    <tr key={booking.id} className="border-b border-border/20 hover:bg-muted/10">
                      <td className="p-4">
                        <div className="font-mono text-primary font-bold text-sm mb-1">{booking.refNumber}</div>
                        <div className="text-sm text-muted-foreground">Req: {new Date(booking.createdAt).toLocaleDateString()}</div>
                      </td>
                      <td className="p-4">
                        <div className="font-medium text-foreground">{booking.customerName}</div>
                        <div className="text-sm text-muted-foreground">{booking.mobile}</div>
                      </td>
                      <td className="p-4">
                        <div className="font-medium text-foreground">{booking.functionType}</div>
                        <div className="text-sm text-muted-foreground">Date: {booking.eventDate} | Guests: {booking.guestCount}</div>
                      </td>
                      <td className="p-4">
                        <Select 
                          value={booking.status} 
                          onValueChange={(v: any) => handleStatusUpdate(booking.id, v)}
                        >
                          <SelectTrigger className={`w-[130px] h-8 text-xs font-bold uppercase tracking-wider ${
                            booking.status === 'pending' ? 'bg-yellow-500/10 text-yellow-500 border-yellow-500/30' :
                            booking.status === 'confirmed' ? 'bg-green-500/10 text-green-500 border-green-500/30' :
                            booking.status === 'completed' ? 'bg-blue-500/10 text-blue-500 border-blue-500/30' :
                            'bg-red-500/10 text-red-500 border-red-500/30'
                          }`}>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="pending">Pending</SelectItem>
                            <SelectItem value="confirmed">Confirmed</SelectItem>
                            <SelectItem value="completed">Completed</SelectItem>
                            <SelectItem value="rejected">Rejected</SelectItem>
                          </SelectContent>
                        </Select>
                      </td>
                      <td className="p-4 text-right">
                        <Button variant="ghost" size="sm" className="h-8">View Details</Button>
                      </td>
                    </tr>
                  ))}
                  {(!data?.bookings || data.bookings.length === 0) && (
                    <tr>
                      <td colSpan={5} className="p-12 text-center text-muted-foreground">
                        No bookings found matching the current filters.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            )}
          </div>
          
          {(data?.total ?? 0) > 0 && (
            <div className="p-4 border-t border-border/50 flex items-center justify-between bg-muted/20">
              <div className="text-sm text-muted-foreground">
                Showing page {page} of {Math.ceil((data?.total ?? 0) / 20)} ({data?.total ?? 0} total)
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" disabled={page === 1} onClick={() => setPage(p => p - 1)}>Previous</Button>
                <Button variant="outline" size="sm" disabled={page >= Math.ceil((data?.total ?? 0) / 20)} onClick={() => setPage(p => p + 1)}>Next</Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  );
}
