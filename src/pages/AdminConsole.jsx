import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import ApperIcon from '@/components/ApperIcon';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export const route = {
  path: '/admin-console',
  layout: 'public',
  access: 'public'
};

const STORAGE_KEY = 'tickethub_demo_bookings_v1';
const statuses = ['Pending review', 'Confirmed (demo)', 'Cancelled (demo)'];

function readBookings() {
  try {
    const value = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || '[]');
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

function money(value) {
  return '₹' + Number(value || 0).toLocaleString('en-IN');
}

export default function AdminConsole() {
  const [bookings, setBookings] = useState([]);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  useEffect(() => {
    setBookings(readBookings());
  }, []);

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    return bookings.filter((booking) => {
      const matchesSearch = !term || [booking.reference, booking.title, booking.category, booking.passengerName]
        .some((value) => String(value || '').toLowerCase().includes(term));
      const status = booking.adminStatus || 'Pending review';
      return matchesSearch && (statusFilter === 'all' || status === statusFilter);
    }).sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
  }, [bookings, search, statusFilter]);

  const totalValue = bookings.reduce((sum, booking) => sum + Number(booking.total || 0), 0);
  const confirmed = bookings.filter((booking) => booking.adminStatus === 'Confirmed (demo)').length;
  const pending = bookings.filter((booking) => !booking.adminStatus || booking.adminStatus === 'Pending review').length;

  function updateStatus(reference, nextStatus) {
    const updated = bookings.map((booking) => booking.reference === reference
      ? { ...booking, adminStatus: nextStatus }
      : booking);
    setBookings(updated);
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  }

  return (
    <main className="min-h-svh bg-background text-foreground">
      <header className="border-b border-border bg-card">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link to="/" className="flex items-center gap-2.5" aria-label="TicketHub home">
            <span className="grid size-9 place-items-center rounded-lg bg-primary text-primary-foreground"><ApperIcon name="Ticket" size={19} /></span>
            <span className="font-heading text-lg font-bold">ticket<span className="text-primary">hub</span><span className="text-highlight">.</span></span>
          </Link>
          <div className="flex items-center gap-2">
            <Badge variant="outline">Prototype · Local data</Badge>
            <Button asChild size="sm" variant="ghost"><Link to="/"><ApperIcon name="ArrowLeft" size={15} className="mr-1.5" />Home</Link></Button>
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Operations workspace · Phase 07</p>
            <h1 className="mt-2 font-heading text-3xl font-bold tracking-tight sm:text-4xl">Admin console</h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">Review demo reservations created in this browser and update their prototype workflow status.</p>
          </div>
          <Button asChild variant="outline"><Link to="/my-bookings">Open customer booking view <ApperIcon name="ArrowUpRight" size={16} className="ml-2" /></Link></Button>
        </div>

        <div className="mt-5 flex gap-3 rounded-xl border border-border bg-muted/60 p-4 text-sm leading-6">
          <ApperIcon name="Info" size={19} className="mt-0.5 shrink-0 text-primary" />
          <p><strong>Demo environment:</strong> this console is not protected by admin authentication. It reads and updates local browser storage only; no real customers, provider reservations, payments or revenue are accessed.</p>
        </div>

        <div className="mt-7 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <Card className="shadow-none"><CardContent className="p-5"><p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Saved demo bookings</p><p className="mt-2 font-mono text-3xl font-bold">{bookings.length}</p><p className="mt-1 text-xs text-muted-foreground">This browser only</p></CardContent></Card>
          <Card className="shadow-none"><CardContent className="p-5"><p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Pending review</p><p className="mt-2 font-mono text-3xl font-bold">{pending}</p><p className="mt-1 text-xs text-muted-foreground">No provider confirmation implied</p></CardContent></Card>
          <Card className="shadow-none"><CardContent className="p-5"><p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Marked confirmed</p><p className="mt-2 font-mono text-3xl font-bold">{confirmed}</p><p className="mt-1 text-xs text-muted-foreground">Prototype status only</p></CardContent></Card>
          <Card className="shadow-none"><CardContent className="p-5"><p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Indicative booking value</p><p className="mt-2 font-mono text-3xl font-bold">{money(totalValue)}</p><p className="mt-1 text-xs text-muted-foreground">Not collected revenue</p></CardContent></Card>
        </div>

        <section className="mt-9">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div><h2 className="font-heading text-2xl font-bold">Booking management</h2><p className="mt-1 text-sm text-muted-foreground">Search by reference, passenger, category or booking title.</p></div>
            <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row">
              <div className="relative sm:w-72"><ApperIcon name="Search" size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" /><Input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search bookings..." className="pl-9" /></div>
              <Select value={statusFilter} onValueChange={setStatusFilter}><SelectTrigger className="sm:w-48"><SelectValue placeholder="Filter status" /></SelectTrigger><SelectContent><SelectItem value="all">All statuses</SelectItem>{statuses.map((status) => <SelectItem key={status} value={status}>{status}</SelectItem>)}</SelectContent></Select>
            </div>
          </div>

          <div className="mt-4 overflow-hidden rounded-xl border border-border bg-card">
            <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-3 border-b border-border bg-muted/50 px-4 py-3 text-[11px] font-bold uppercase tracking-wider text-muted-foreground sm:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)_auto_auto]">
              <span>Booking / passenger</span><span className="hidden sm:block">Category</span><span>Value</span><span>Status</span>
            </div>
            {filtered.length ? filtered.map((booking, index) => {
              const currentStatus = booking.adminStatus || 'Pending review';
              return (
                <div key={booking.reference || index} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 border-b border-border px-4 py-4 last:border-0 sm:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)_auto_auto]">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold">{booking.title || 'Ticket booking'}</p>
                    <p className="mt-1 truncate text-xs text-muted-foreground">{booking.passengerName || 'Passenger not supplied'} · {booking.reference || 'No reference'}</p>
                    <p className="mt-1 text-[11px] text-muted-foreground">{booking.createdAt ? new Date(booking.createdAt).toLocaleString() : 'Date unavailable'}</p>
                    <p className="mt-1 text-xs text-muted-foreground sm:hidden">{booking.category || 'Other'}</p>
                  </div>
                  <span className="hidden text-sm text-muted-foreground sm:block">{booking.category || 'Other'}</span>
                  <strong className="whitespace-nowrap font-mono text-sm">{money(booking.total)}</strong>
                  <Select value={currentStatus} onValueChange={(value) => updateStatus(booking.reference, value)}>
                    <SelectTrigger className="h-9 w-[145px] text-xs"><SelectValue /></SelectTrigger>
                    <SelectContent>{statuses.map((status) => <SelectItem key={status} value={status}>{status}</SelectItem>)}</SelectContent>
                  </Select>
                </div>
              );
            }) : (
              <div className="px-5 py-14 text-center">
                <span className="mx-auto grid size-12 place-items-center rounded-xl bg-muted text-muted-foreground"><ApperIcon name="Inbox" size={23} /></span>
                <h3 className="mt-4 font-heading text-lg font-bold">{bookings.length ? 'No matching bookings' : 'No demo bookings yet'}</h3>
                <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted-foreground">{bookings.length ? 'Try another search or status filter.' : 'Complete a sample checkout in TicketHub. The saved record will appear here when this browser is used.'}</p>
                <Button asChild className="mt-5" variant="outline"><Link to="/">Explore TicketHub</Link></Button>
              </div>
            )}
          </div>
          <p className="mt-3 text-xs text-muted-foreground">Status edits are saved in localStorage on this device and are visible only to this browser profile.</p>
        </section>
      </section>
    </main>
  );
}
