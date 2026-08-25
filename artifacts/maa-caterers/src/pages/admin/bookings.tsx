import React, { useState } from 'react';
import { useListBookings, useUpdateBooking } from '@workspace/api-client-react';
import type { Booking } from '@workspace/api-client-react';
import { AdminLayout } from './dashboard';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Loader2, Search, Eye, Phone, Mail, MapPin, Calendar, Users, UtensilsCrossed } from 'lucide-react';
import { Input } from '@/components/ui/input';

function countMenuDishes(menu: unknown) {
  if (!menu || typeof menu !== 'object') return 0;
  return Object.values(menu as Record<string, unknown>)
    .reduce<number>((count: number, items: unknown) => count + (Array.isArray(items) ? items.length : 0), 0);
}

export default function ManageBookings() {
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [page, setPage] = useState(1);
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);

  const { data, isLoading, refetch } = useListBookings({
    status: statusFilter === 'all' ? undefined : statusFilter,
    page,
    limit: 20,
  });

  const updateBooking = useUpdateBooking();

  const handleStatusUpdate = async (id: number, status: 'pending' | 'confirmed' | 'completed' | 'rejected') => {
    await updateBooking.mutateAsync({ id, data: { status } });
    refetch();
  };

  const DetailRow = ({ label, value, icon }: { label: string; value?: string | null; icon?: React.ReactNode }) => {
    if (!value) return null;
    return (
      <div className="flex items-start gap-3 py-2 border-b border-border/20 last:border-0">
        {icon && <div className="text-primary mt-0.5 shrink-0">{icon}</div>}
        <div>
          <p className="text-xs text-muted-foreground uppercase tracking-wider">{label}</p>
          <p className="text-sm text-foreground font-medium">{value}</p>
        </div>
      </div>
    );
  };

  const ArrayDetail = ({ label, values }: { label: string; values?: string[] | null }) => {
    if (!values || values.length === 0) return null;
    return (
      <div className="flex items-start gap-3 py-2 border-b border-border/20 last:border-0">
        <div>
          <p className="text-xs text-muted-foreground uppercase tracking-wider">{label}</p>
          <p className="text-sm text-foreground font-medium">{values.join(', ')}</p>
        </div>
      </div>
    );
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
                  {data?.bookings?.map((booking: Booking) => (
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
                        <div className="text-sm text-muted-foreground">
                          {booking.eventDate} | Guests: {booking.guestCount}
                          {booking.eventName ? ` | ${booking.eventName}` : ''}
                        </div>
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
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-8"
                          onClick={() => setSelectedBooking(booking)}
                        >
                          <Eye className="w-4 h-4 mr-1" /> View
                        </Button>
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

      {/* Booking Details Dialog */}
      <Dialog open={!!selectedBooking} onOpenChange={() => setSelectedBooking(null)}>
        <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto">
          {selectedBooking && (
            <>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2 text-primary">
                  <span className="font-mono text-lg">{selectedBooking.refNumber}</span>
                </DialogTitle>
                <DialogDescription>
                  Submitted on {new Date(selectedBooking.createdAt).toLocaleDateString('en-IN', { dateStyle: 'long' })}
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-4 mt-2">
                {/* Customer Section */}
                <div className="bg-muted/30 rounded-lg p-4">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-primary mb-3">Customer Details</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
                    <DetailRow label="Name" value={selectedBooking.customerName} icon={<Users className="w-4 h-4" />} />
                    <DetailRow label="Mobile" value={selectedBooking.mobile} icon={<Phone className="w-4 h-4" />} />
                    <DetailRow label="WhatsApp" value={selectedBooking.whatsapp || selectedBooking.mobile} />
                    <DetailRow label="Email" value={selectedBooking.email} icon={<Mail className="w-4 h-4" />} />
                  </div>
                </div>

                {/* Event Section */}
                {selectedBooking.events && selectedBooking.events.length > 1 && (
                  <div className="bg-muted/30 rounded-lg p-4">
                    <h3 className="text-sm font-bold uppercase tracking-wider text-primary mb-3">All Events ({selectedBooking.events.length})</h3>
                    <div className="space-y-3">
                      {selectedBooking.events.map((event: any, index: number) => (
                        <div key={index} className="border border-primary/20 rounded-md p-3">
                          <p className="font-semibold">{index + 1}. {event.functionType}</p>
                          <p className="text-sm text-muted-foreground">{event.eventDate} · {event.guestCount} guests · {event.venueAddress || event.venueName || event.city || 'Venue not specified'}</p>
                          <p className="text-xs text-muted-foreground mt-1">{countMenuDishes(event.selectedMenu)} dishes selected</p>
                          {event.selectedMenu && (Object.entries(event.selectedMenu) as [string, unknown][]) .map(([category, dishes]) => (
                            <p key={category} className="text-xs mt-2"><span className="font-semibold">{category}:</span> {(dishes as string[]).join(', ')}</p>
                          ))}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                <div className="bg-muted/30 rounded-lg p-4">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-primary mb-3">Event Details</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
                    <DetailRow label="Event Type" value={selectedBooking.functionType} />
                    <DetailRow label="Event Name" value={selectedBooking.eventName} />
                    <DetailRow label="Event Date" value={selectedBooking.eventDate} icon={<Calendar className="w-4 h-4" />} />
                    <DetailRow label="Event Time" value={selectedBooking.eventTime || undefined} />
                    <DetailRow label="Catering Type" value={selectedBooking.cateringType || undefined} />
                    <DetailRow label="Guests" value={selectedBooking.guestCount?.toString()} icon={<Users className="w-4 h-4" />} />
                    <DetailRow label="Budget" value={selectedBooking.budgetRange} />
                    <DetailRow label="Preferred Contact Time" value={selectedBooking.preferredContactTime} />
                  </div>
                </div>

                {/* Venue Section */}
                <div className="bg-muted/30 rounded-lg p-4">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-primary mb-3">Venue Details</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
                    <DetailRow label="Venue Type" value={selectedBooking.venueType || undefined} />
                    <DetailRow label="Venue Type (Other)" value={selectedBooking.venueTypeOther} />
                    <DetailRow label="Venue Name" value={selectedBooking.venueName} />
                    <DetailRow label="City" value={selectedBooking.city} />
                    <DetailRow label="Address" value={selectedBooking.venueAddress} icon={<MapPin className="w-4 h-4" />} />
                    <DetailRow label="Pincode" value={selectedBooking.pincode} />
                  </div>
                </div>

                {/* Preferences & Services */}
                <div className="bg-muted/30 rounded-lg p-4">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-primary mb-3">Preferences & Services</h3>
                  <ArrayDetail label="Food Preferences" values={selectedBooking.foodPreferences} />
                  <ArrayDetail label="Additional Services" values={selectedBooking.additionalServices} />
                  <DetailRow label="Other Services" value={selectedBooking.additionalServicesOther} />
                  <DetailRow label="Special Requirements" value={selectedBooking.specialRequirements} />
                  <DetailRow label="Additional Notes" value={selectedBooking.additionalNotes} />
                </div>

                {/* Menu Section */}
                {selectedBooking.selectedMenu && Object.keys(selectedBooking.selectedMenu).length > 0 && (
                  <div className="bg-muted/30 rounded-lg p-4">
                    <h3 className="text-sm font-bold uppercase tracking-wider text-primary mb-3">Selected Menu</h3>
                    {Object.entries(selectedBooking.selectedMenu).map(([catName, dishes]) => (
                      <div key={catName} className="mb-3 last:mb-0">
                        <p className="text-xs font-semibold text-foreground mb-1">{catName}</p>
                        <p className="text-sm text-muted-foreground">{(dishes as string[]).join(', ')}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </AdminLayout>
  );
}
