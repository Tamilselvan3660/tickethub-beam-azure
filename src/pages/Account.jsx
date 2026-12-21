import { Link } from 'react-router-dom';
import { useAuth } from '@/layouts/RootLayout';
import ApperIcon from '@/components/ApperIcon';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

export const route = {
  path: '/account',
  layout: 'public',
  access: 'authenticated'
};

export default function Account() {
  const { user, logout } = useAuth();
  const fullName = [user?.firstName, user?.lastName].filter(Boolean).join(' ') || 'TicketHub member';
  const email = user?.emailAddress || 'Email not available';
  const initials = fullName.split(' ').map((part) => part[0]).join('').slice(0, 2).toUpperCase();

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
            <Link to="/"><ApperIcon name="ArrowLeft" size={16} className="mr-2" />Explore tickets</Link>
          </Button>
        </div>
      </header>

      <section className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
        <div className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Your TicketHub</p>
          <h1 className="mt-2 font-heading text-3xl font-bold tracking-tight sm:text-4xl">Your account</h1>
          <p className="mt-2 text-sm text-muted-foreground">Manage your profile and keep your plans in one place.</p>
        </div>

        <div className="grid gap-5 lg:grid-cols-[1fr_1.15fr]">
          <Card className="rounded-2xl">
            <CardHeader>
              <CardTitle className="text-base">Profile details</CardTitle>
              <CardDescription>Your signed-in TicketHub identity.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-4">
                <div className="grid size-14 shrink-0 place-items-center rounded-full bg-primary text-lg font-bold text-primary-foreground">{initials}</div>
                <div className="min-w-0">
                  <p className="truncate font-semibold">{fullName}</p>
                  <p className="truncate text-sm text-muted-foreground">{email}</p>
                </div>
              </div>
              <div className="mt-6 space-y-3 border-t border-border pt-5 text-sm">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-muted-foreground">Account status</span>
                  <span className="inline-flex items-center gap-1.5 font-medium text-success"><span className="size-2 rounded-full bg-success" />Signed in</span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-muted-foreground">Membership</span>
                  <span className="font-medium">TicketHub customer</span>
                </div>
              </div>
              <Button variant="outline" className="mt-6 w-full" onClick={logout}>
                <ApperIcon name="LogOut" size={16} className="mr-2" />Sign out
              </Button>
            </CardContent>
          </Card>

          <div className="space-y-5">
            <Card className="rounded-2xl border-primary/30">
              <CardHeader>
                <div className="flex items-center gap-2 text-primary">
                  <ApperIcon name="TicketCheck" size={19} />
                  <CardTitle className="text-base text-foreground">My bookings</CardTitle>
                </div>
                <CardDescription>View your travel, movie and event reservations together.</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-6 text-muted-foreground">Your booking history will appear here after live booking providers are connected and your first reservation is confirmed.</p>
                <Button asChild className="mt-5 w-full sm:w-auto">
                  <Link to="/my-bookings">Open my bookings <ApperIcon name="ArrowRight" size={16} className="ml-2" /></Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="rounded-2xl">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <ApperIcon name="Compass" size={19} className="text-highlight" />
                  <CardTitle className="text-base">Discover something new</CardTitle>
                </div>
                <CardDescription>Explore all six TicketHub categories.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-2 text-sm sm:grid-cols-3">
                  {[
                    ['Plane', 'Flights'],
                    ['TrainFront', 'Trains'],
                    ['BusFront', 'Buses'],
                    ['Clapperboard', 'Movies'],
                    ['Ticket', 'Events'],
                    ['FerrisWheel', 'Attractions']
                  ].map(([icon, label]) => (
                    <div key={label} className="flex items-center gap-2 rounded-lg bg-muted/70 px-3 py-2.5">
                      <ApperIcon name={icon} size={16} className="text-primary" />
                      <span>{label}</span>
                    </div>
                  ))}
                </div>
                <Button asChild variant="outline" className="mt-5 w-full">
                  <Link to="/">Browse TicketHub</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </main>
  );
}