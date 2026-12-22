import { Link, useSearchParams } from 'react-router-dom';
import ApperIcon from '@/components/ApperIcon';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export const route = {
  path: '/booking-confirmation',
  layout: 'public',
  access: 'public'
};

export default function BookingConfirmation() {
  const [params] = useSearchParams();
  const reference = params.get('ref') || 'DEMO-REFERENCE';
  const title = params.get('title') || 'TicketHub sample booking';
  const category = params.get('category') || 'Ticket';
  return (
    <main className="min-h-svh bg-background px-4 py-12 text-foreground">
      <div className="mx-auto max-w-xl rounded-2xl border border-border bg-card p-6 text-center shadow-sm sm:p-9">
        <span className="mx-auto grid size-16 place-items-center rounded-full bg-muted text-primary"><ApperIcon name="check" size={32} /></span>
        <Badge variant="outline" className="mt-5">Demo booking saved</Badge>
        <h1 className="mt-4 font-heading text-3xl font-bold">Your demo journey is ready</h1>
        <p className="mt-3 text-sm leading-6 text-muted-foreground">TicketHub saved this sample booking in this browser so you can test the booking-management experience. No provider reservation, payment or valid ticket was created.</p>
        <div className="mt-7 rounded-xl bg-muted p-4 text-left">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Demo reference</p>
          <p className="mt-1 font-mono text-lg font-bold">{reference}</p>
          <div className="mt-4 flex justify-between gap-4 border-t border-border pt-3 text-sm"><span className="text-muted-foreground">Booking</span><strong className="text-right">{title}</strong></div>
          <div className="mt-2 flex justify-between gap-4 text-sm"><span className="text-muted-foreground">Category</span><strong>{category}</strong></div>
          <div className="mt-2 flex justify-between gap-4 text-sm"><span className="text-muted-foreground">Status</span><strong className="text-primary">Demo only</strong></div>
        </div>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Button asChild className="flex-1"><Link to="/my-bookings">View my bookings</Link></Button>
          <Button asChild variant="outline" className="flex-1"><Link to="/">Explore TicketHub</Link></Button>
        </div>
      </div>
    </main>
  );
}