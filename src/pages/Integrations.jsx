import { Link } from 'react-router-dom';
import ApperIcon from '@/components/ApperIcon';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export const route = {
  path: '/integrations',
  layout: 'public',
  access: 'public'
};

const bookingGroups = [
  {
    title: 'Flights',
    icon: 'Plane',
    status: 'Partner required',
    description: 'Connect an authorized flight distribution partner for schedules, live fares, fare rules, ticketing and cancellations.',
    requirements: ['Commercial partner agreement and production API access', 'Search, pricing, booking and ticketing API scopes', 'Ancillary, refund and cancellation workflows']
  },
  {
    title: 'Trains',
    icon: 'TrainFront',
    status: 'Partner required',
    description: 'Rail bookings require an authorized integration route and compliance with the rail provider’s distribution rules.',
    requirements: ['Authorized rail partner / B2B access', 'Availability, passenger, PNR and cancellation interfaces', 'Required identity and passenger-data handling']
  },
  {
    title: 'Buses',
    icon: 'BusFront',
    status: 'Partner required',
    description: 'Connect bus aggregators or operator APIs for route search, boarding points, seat maps and confirmed tickets.',
    requirements: ['Aggregator or operator credentials', 'Live seat inventory and temporary seat holds', 'Ticket issue, cancellation and refund callbacks']
  },
  {
    title: 'Movies & events',
    icon: 'Clapperboard',
    status: 'Partner required',
    description: 'A cinema, event or ticketing partner must supply venue listings, showtimes, seat inventory and ticket issuance.',
    requirements: ['Content and ticketing distribution agreement', 'Showtime, venue, seat-map and inventory APIs', 'QR / barcode ticket delivery and refund rules']
  },
  {
    title: 'Attractions',
    icon: 'FerrisWheel',
    status: 'Partner required',
    description: 'Connect attraction and experience suppliers for dated admission, capacity checks and voucher delivery.',
    requirements: ['Supplier or experiences aggregator access', 'Availability, capacity and pricing APIs', 'Voucher, redemption and cancellation support']
  }
];

const rollout = [
  { step: '01', title: 'Choose partners', detail: 'Select providers for each category and confirm commercial access, sandbox availability and production terms.' },
  { step: '02', title: 'Add credentials securely', detail: 'Register API secrets in the hosting dashboard. Never place private keys in browser code or commit them to source control.' },
  { step: '03', title: 'Connect server endpoints', detail: 'Build server-side adapters for search, price recheck, booking, cancellation and provider webhooks.' },
  { step: '04', title: 'Verify end-to-end', detail: 'Test sandbox transactions, duplicate requests, timeouts, refunds, reconciliation and customer notifications before launch.' }
];

export default function Integrations() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border bg-card">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link to="/" className="flex items-center gap-2.5" aria-label="TicketHub home">
            <span className="grid size-9 place-items-center rounded-lg bg-primary text-primary-foreground"><ApperIcon name="Ticket" size={19} /></span>
            <span className="brand-mark text-lg font-bold">ticket<span className="text-primary">hub</span><span className="text-highlight">.</span></span>
          </Link>
          <Badge variant="outline" className="rounded-full">Integration readiness</Badge>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-4 pb-10 pt-10 sm:px-6 lg:px-8">
        <Button asChild variant="ghost" size="sm" className="-ml-3 mb-5">
          <Link to="/"><ApperIcon name="ArrowLeft" size={16} className="mr-2" />Back to TicketHub</Link>
        </Button>
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Phase 05 · Partner connections</p>
          <h1 className="mt-3 font-heading text-3xl font-bold tracking-tight sm:text-4xl">From demo listings to real bookings.</h1>
          <p className="mt-4 text-base leading-7 text-muted-foreground">TicketHub’s search and checkout screens are ready for provider adapters. Each category below still needs an authorized partner, API access and end-to-end testing before customers can buy a real ticket.</p>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <Card className="border-border shadow-none">
            <CardContent className="p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Booking categories</p>
              <p className="mt-2 text-3xl font-bold">6</p>
              <p className="mt-1 text-xs text-muted-foreground">Flights, trains, buses, movies, events and attractions</p>
            </CardContent>
          </Card>
          <Card className="border-border shadow-none">
            <CardContent className="p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Live providers</p>
              <p className="mt-2 text-3xl font-bold">0</p>
              <p className="mt-1 text-xs text-muted-foreground">No partner credentials or live inventory connected</p>
            </CardContent>
          </Card>
          <Card className="border-border shadow-none">
            <CardContent className="p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Payment gateway</p>
              <p className="mt-2 text-xl font-bold">Not selected</p>
              <p className="mt-1 text-xs text-muted-foreground">Razorpay, Cashfree or another supported provider can be evaluated</p>
            </CardContent>
          </Card>
        </div>

        <div className="mt-10 flex items-end justify-between gap-4">
          <div>
            <h2 className="font-heading text-2xl font-bold">Provider requirements</h2>
            <p className="mt-1 text-sm text-muted-foreground">Connection status is intentionally marked as pending.</p>
          </div>
          <Badge variant="secondary" className="hidden sm:inline-flex">Sandbox / production access needed</Badge>
        </div>

        <div className="mt-5 grid gap-4 lg:grid-cols-2">
          {bookingGroups.map((group) => (
            <Card key={group.title} className="border-border shadow-none">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="grid size-10 place-items-center rounded-xl bg-primary/10 text-primary"><ApperIcon name={group.icon} size={20} /></span>
                    <CardTitle className="font-heading text-lg">{group.title}</CardTitle>
                  </div>
                  <Badge variant="outline" className="shrink-0">{group.status}</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-6 text-muted-foreground">{group.description}</p>
                <ul className="mt-4 space-y-2">
                  {group.requirements.map((item) => (
                    <li key={item} className="flex gap-2 text-sm leading-5">
                      <ApperIcon name="CircleDot" size={15} className="mt-0.5 shrink-0 text-highlight" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>

        <section className="mt-10 rounded-2xl border border-border bg-card p-5 sm:p-7">
          <div className="flex items-start gap-3">
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-highlight/15 text-highlight"><ApperIcon name="WalletCards" size={21} /></span>
            <div>
              <h2 className="font-heading text-xl font-bold">Payments and settlement</h2>
              <p className="mt-1 text-sm leading-6 text-muted-foreground">Choose one payment gateway after confirming business onboarding, supported payment methods, settlement timelines, refund APIs and webhook verification.</p>
            </div>
          </div>
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            {[
              { name: 'Razorpay', detail: 'UPI, cards and net banking; confirm merchant eligibility and API access.' },
              { name: 'Cashfree Payments', detail: 'Evaluate checkout, refunds, webhooks and settlement reporting.' },
              { name: 'Other gateway', detail: 'A provider with suitable India operations and supported server APIs can be used.' }
            ].map((provider) => (
              <div key={provider.name} className="rounded-xl border border-border p-4">
                <p className="font-semibold">{provider.name}</p>
                <p className="mt-2 text-xs leading-5 text-muted-foreground">{provider.detail}</p>
                <Badge variant="secondary" className="mt-3">Not connected</Badge>
              </div>
            ))}
          </div>
          <p className="mt-5 rounded-lg bg-muted p-3 text-xs leading-5 text-muted-foreground">Security rule: payment secrets stay server-side. The browser must never receive secret keys, and a successful redirect alone must not be treated as proof of payment; verify the gateway response or signed webhook.</p>
        </section>

        <section className="mt-10">
          <h2 className="font-heading text-2xl font-bold">Integration rollout</h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {rollout.map((item) => (
              <div key={item.step} className="flex gap-4 rounded-xl border border-border bg-card p-5">
                <span className="font-mono text-sm font-bold text-primary">{item.step}</span>
                <div><h3 className="font-semibold">{item.title}</h3><p className="mt-1 text-sm leading-6 text-muted-foreground">{item.detail}</p></div>
              </div>
            ))}
          </div>
        </section>

        <div className="mt-10 flex flex-col gap-3 rounded-2xl bg-primary p-6 text-primary-foreground sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-heading text-xl font-bold">Ready to connect the first provider?</h2>
            <p className="mt-1 text-sm text-primary-foreground/80">Choose the booking partner and payment gateway before production API work begins.</p>
          </div>
          <Button asChild variant="secondary" className="shrink-0">
            <a href="mailto:hello@tickethub.example?subject=TicketHub%20provider%20integration">Plan integrations <ApperIcon name="ArrowUpRight" size={16} className="ml-2" /></a>
          </Button>
        </div>

        <p className="mt-6 text-xs leading-5 text-muted-foreground">This page is an implementation checklist, not a live integration dashboard. No provider has been contacted, no credentials have been entered and no booking or payment is currently processed.</p>
      </section>
    </main>
  );
}
