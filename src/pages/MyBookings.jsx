import { Link } from 'react-router-dom';
import ApperIcon from '@/components/ApperIcon';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

export const route = {
  path: '/my-bookings',
  layout: 'public',
  access: 'authenticated'
};

export default function MyBookings() {
  return (
    <main className="min-h-svh bg-background text-foreground">
      <header className="border-b border-border bg-card">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6">
          <Link to="/" className="flex items-center gap-2.5" aria-label="TicketHub home">
            <span className="grid size-9 place-items-center rounded-lg bg-primary text-primary-foreground">
              <ApperIcon name="Ticket" size={19} />
            </span>
            <span className="font-heading text-lg font-bold">ticket<span className="text-primary">hub</span><span className="text-highlight">.</span></span>
          </Link>
          <Button asChild variant="ghost" size="sm">
            <Link to="/account"><ApperIcon name="UserRound" size={16} className="mr-2" />My account</Link>
          </Button>
        </div>
      </header>

      <section className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
        <Button asChild variant="ghost" size="sm" className="-ml-3 mb-5">
          <Link to="/account"><ApperIcon name="ArrowLeft" size={16} className="mr-2" />Back to account</Link>
        </Button>
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Your reservations</p>
        <h1 className="mt-2 font-heading text-3xl font-bold tracking-tight sm:text-4xl">My bookings</h1>
        <p className="mt-2 text-sm text-muted-foreground">One place for your confirmed journeys and experiences.</p>

        <Card className="mt-8 rounded-2xl border-dashed">
          <CardContent className="flex flex-col items-center px-6 py-14 text-center">
            <span className="grid size-16 place-items-center rounded-2xl bg-primary/10 text-primary">
              <ApperIcon name="Ticket" size={30} />
            </span>
            <h2 className="mt-5 font-heading text-xl font-bold">Your next adventure starts here</h2>
            <p className="mt-2 max-w-md text-sm leading-6 text-muted-foreground">No confirmed bookings to show yet. Once authorized booking partners are connected and a reservation is completed, its ticket and status will appear here.</p>
            <Button asChild className="mt-6">
              <Link to="/">Explore tickets <ApperIcon name="ArrowRight" size={16} className="ml-2" /></Link>
            </Button>
          </CardContent>
        </Card>
        <p className="mt-5 text-center text-xs text-muted-foreground">This page does not create or confirm reservations. Sample listings are not live inventory.</p>
      </section>
    </main>
  );
}