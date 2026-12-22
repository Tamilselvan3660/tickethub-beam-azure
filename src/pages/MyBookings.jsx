import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import ApperIcon from '@/components/ApperIcon';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export const route = {
  path: '/my-bookings',
  layout: 'public',
  access: 'public'
};

const STORAGE_KEY = 'tickethub_demo_bookings_v1';

export default function MyBookings() {
  const [bookings, setBookings] = useState([]);
  useEffect(() => {
    try {
      const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || '[]');
      setBookings(Array.isArray(saved) ? saved : []);
    } catch {
      setBookings([]);
    }
  }, []);

  function clearDemoBookings() {
    window.localStorage.removeItem(STORAGE_KEY);
    setBookings([]);
  }

  return (
    <main className="min-h-svh bg-background text-foreground">
      <header className="border-b border-border bg-card">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6">
          <Link to="/" className="flex items-center gap-2.5" aria-label="TicketHub home">
            <span className="grid size-9 place-items-center rounded-lg bg-primary text-primary-foreground"><ApperIcon name="Ticket" size={19} /></span>
            <span className="font-heading text-lg font-bold">ticket<span className="text-primary">hub</span><span className="text-highlight">.</span></span>
          </Link>
          <div className="flex items-center gap-1"><Button asChild variant="ghost" size="sm"><Link to="/admin-console"><ApperIcon name="LayoutDashboard" size={16} className="mr-1.5" />Admin</Link></Button><Button asChild variant="ghost" size="sm"><Link to="/account"><ApperIcon name="UserRound" size={16} className="mr-2" />My account</Link></Button></div>
        </div>
      </header>
      <section className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
        <Button asChild variant="ghost" size="sm" className="-ml-3 mb-5"><Link to="/account"><ApperIcon name="ArrowLeft" size={16} className="mr-2" />Back to account</Link></Button>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Your reservations</p>
            <h1 className="mt-2 font-heading text-3xl font-bold tracking-tight sm:text-4xl">My bookings</h1>
            <p className="mt-2 text-sm text-muted-foreground">Your saved TicketHub demo booking activity.</p>
          </div>
          {bookings.length > 0 && <Button variant="outline" size="sm" onClick={clearDemoBookings}>Clear demo history</Button>}
        </div>
        {bookings.length ? (
          <div className="mt-8 space-y-4">
            {bookings.map((booking) => (
              <Card key={booking.reference} className="rounded-2xl">
                <CardContent className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-start gap-3">
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary"><ApperIcon name="Ticket" size={20} /></span>
                    <div className="min-w-0">
                      <h2 className="font-heading font-bold">{booking.title}</h2>
                      <p className="mt-1 text-xs text-muted-foreground">{booking.category} · {new Date(booking.createdAt).toLocaleString()}</p>
                      <p className="mt-1 font-mono text-xs text-muted-foreground">{booking.reference}</p>
                      <p className="mt-2 text-sm">{booking.passengerName} · {booking.seats?.join(', ')}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
                    <div className="text-right"><p className="font-heading text-lg font-bold">₹{Number(booking.total || 0).toLocaleString('en-IN')}</p><Badge variant="outline">Demo only</Badge></div>
                    <Button asChild size="sm" variant="outline"><Link to={'/booking-confirmation?ref=' + encodeURIComponent(booking.reference) + '&title=' + encodeURIComponent(booking.title) + '&category=' + encodeURIComponent(booking.category)}>View details</Link></Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="mt-8 rounded-2xl border-dashed">
            <CardContent className="flex flex-col items-center px-6 py-14 text-center">
              <span className="grid size-16 place-items-center rounded-2xl bg-primary/10 text-primary"><ApperIcon name="Ticket" size={30} /></span>
              <h2 className="mt-5 font-heading text-xl font-bold">No demo bookings yet</h2>
              <p className="mt-2 max-w-md text-sm leading-6 text-muted-foreground">Complete the sample checkout to see a demo booking appear here. This history is stored only in this browser.</p>
              <Button asChild className="mt-6"><Link to="/">Explore tickets <ApperIcon name="ArrowRight" size={16} className="ml-2" /></Link></Button>
            </CardContent>
          </Card>
        )}
        <p className="mt-5 text-center text-xs text-muted-foreground">Demo records are stored locally and are not synced to an account or booking provider. They are not valid tickets.</p>
      </section>
    </main>
  );
}