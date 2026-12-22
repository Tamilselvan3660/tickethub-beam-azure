import { useMemo, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import ApperIcon from '@/components/ApperIcon';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';

export const route = {
  path: '/checkout',
  layout: 'public',
  access: 'public'
};

const seatOptions = ['A1', 'A2', 'A3', 'A4', 'B1', 'B2', 'B3', 'B4', 'C1', 'C2', 'C3', 'C4'];
const occupiedSeats = ['A2', 'B3', 'C1'];

export default function Checkout() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const category = params.get('category') || 'Flights';
  const title = params.get('title') || 'TicketHub sample booking';
  const basePrice = Math.max(0, Number(params.get('price')) || 499);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [reviewed, setReviewed] = useState(false);
  const isExperience = ['Movies', 'Events', 'Attractions'].includes(category);
  const seatLabel = isExperience ? 'Select your seats' : 'Choose preferred seats';
  const seatCount = selectedSeats.length || 1;
  const convenienceFee = Math.round(basePrice * seatCount * 0.025);
  const total = basePrice * seatCount + convenienceFee;

  const formattedTotal = useMemo(() => total.toLocaleString('en-IN'), [total]);

  function toggleSeat(seat) {
    if (occupiedSeats.includes(seat)) return;
    setSelectedSeats((current) => current.includes(seat) ? current.filter((item) => item !== seat) : current.length < 4 ? [...current, seat] : current);
  }

  function continueToReview() {
    if (!name.trim() || !email.trim() || !phone.trim()) {
      toast.error('Please complete all passenger details.');
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      toast.error('Enter a valid email address.');
      return;
    }
    if (phone.replace(/\D/g, '').length < 10) {
      toast.error('Enter a valid 10-digit phone number.');
      return;
    }
    if (!selectedSeats.length) {
      toast.error('Choose at least one seat to continue.');
      return;
    }
    setReviewed(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function demoPayment() {
    const reference = 'TH-DEMO-' + Date.now().toString(36).toUpperCase();
    const booking = {
      reference,
      title,
      category,
      passengerName: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      seats: selectedSeats,
      paymentMethod,
      total,
      status: 'demo',
      createdAt: new Date().toISOString()
    };
    try {
      const existing = JSON.parse(window.localStorage.getItem('tickethub_demo_bookings_v1') || '[]');
      const records = Array.isArray(existing) ? existing : [];
      window.localStorage.setItem('tickethub_demo_bookings_v1', JSON.stringify([booking, ...records].slice(0, 50)));
      navigate('/booking-confirmation?ref=' + encodeURIComponent(reference) + '&title=' + encodeURIComponent(title) + '&category=' + encodeURIComponent(category));
    } catch {
      toast.error('Unable to save this demo booking in this browser.');
    }
  }

  return (
    <main className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border bg-card">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link to="/" className="flex items-center gap-2.5" aria-label="TicketHub home">
            <span className="grid size-9 place-items-center rounded-lg bg-primary text-primary-foreground"><ApperIcon name="Ticket" size={19} /></span>
            <span className="brand-mark text-lg font-bold">ticket<span className="text-primary">hub</span><span className="text-highlight">.</span></span>
          </Link>
          <Badge variant="outline" className="rounded-full">Demo checkout</Badge>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <Button asChild variant="ghost" size="sm" className="-ml-3 mb-5">
          <Link to="/"><ApperIcon name="ArrowLeft" size={16} className="mr-2" />Back to explore</Link>
        </Button>

        <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Booking journey · Step {reviewed ? '3' : '2'} of 3</p>
            <h1 className="mt-2 font-heading text-3xl font-bold tracking-tight sm:text-4xl">{reviewed ? 'Review your booking' : 'Complete your details'}</h1>
            <p className="mt-2 text-sm text-muted-foreground">A sample checkout flow to preview how TicketHub bookings will work.</p>

            <div className="mt-6 flex items-center gap-2" aria-label="Checkout progress">
              {['Details', 'Review', 'Payment'].map((step, index) => (
                <div key={step} className="flex flex-1 items-center gap-2">
                  <span className={`grid size-8 shrink-0 place-items-center rounded-full text-xs font-bold ${(reviewed ? index <= 1 : index === 0) ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`}>{index + 1}</span>
                  <span className="hidden text-xs font-semibold sm:block">{step}</span>
                  {index < 2 && <span className="h-px flex-1 bg-border" />}
                </div>
              ))}
            </div>

            {!reviewed ? (
              <div className="mt-7 space-y-6">
                <section className="rounded-2xl border border-border bg-card p-5 sm:p-6">
                  <div className="flex items-center gap-3">
                    <span className="grid size-10 place-items-center rounded-xl bg-primary/10 text-primary"><ApperIcon name="UserRound" size={19} /></span>
                    <div><h2 className="font-heading text-lg font-bold">Passenger details</h2><p className="text-xs text-muted-foreground">Enter the lead traveller or attendee's details.</p></div>
                  </div>
                  <div className="mt-5 grid gap-4 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <Label htmlFor="guest-name">Full name *</Label>
                      <Input id="guest-name" value={name} onChange={(event) => setName(event.target.value)} placeholder="e.g. Arun Kumar" className="mt-2 h-11" />
                    </div>
                    <div>
                      <Label htmlFor="guest-email">Email address *</Label>
                      <Input id="guest-email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" className="mt-2 h-11" />
                    </div>
                    <div>
                      <Label htmlFor="guest-phone">Mobile number *</Label>
                      <Input id="guest-phone" type="tel" value={phone} onChange={(event) => setPhone(event.target.value)} placeholder="+91 98765 43210" className="mt-2 h-11" />
                    </div>
                  </div>
                </section>

                <section className="rounded-2xl border border-border bg-card p-5 sm:p-6">
                  <div className="flex items-center gap-3">
                    <span className="grid size-10 place-items-center rounded-xl bg-highlight/10 text-highlight"><ApperIcon name="Armchair" size={19} /></span>
                    <div><h2 className="font-heading text-lg font-bold">{seatLabel}</h2><p className="text-xs text-muted-foreground">Select up to four sample seats. Seat map is illustrative.</p></div>
                  </div>
                  <div className="mt-5 flex flex-wrap gap-4 text-xs text-muted-foreground">
                    <span className="flex items-center gap-2"><i className="size-3 rounded border border-border bg-background" /> Available</span>
                    <span className="flex items-center gap-2"><i className="size-3 rounded bg-muted" /> Unavailable</span>
                    <span className="flex items-center gap-2"><i className="size-3 rounded bg-primary" /> Selected</span>
                  </div>
                  <div className="mx-auto mt-5 max-w-sm rounded-xl border border-border bg-muted/40 p-4">
                    <div className="mb-4 flex justify-end"><span className="rounded-full border border-border px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">Front</span></div>
                    <div className="grid grid-cols-4 gap-3">
                      {seatOptions.map((seat) => {
                        const unavailable = occupiedSeats.includes(seat);
                        const active = selectedSeats.includes(seat);
                        return (
                          <button key={seat} type="button" disabled={unavailable} aria-pressed={active} onClick={() => toggleSeat(seat)} className={`min-h-11 rounded-lg border text-xs font-bold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed ${active ? 'border-primary bg-primary text-primary-foreground' : unavailable ? 'border-muted bg-muted text-muted-foreground/50' : 'border-border bg-background hover:border-primary'}`}>
                            {seat}
                          </button>
                        );
                      })}
                    </div>
                    <p className="mt-4 text-center text-xs text-muted-foreground">{selectedSeats.length ? selectedSeats.join(', ') : 'Tap a seat to select it'}</p>
                  </div>
                </section>

                <section className="rounded-2xl border border-border bg-card p-5 sm:p-6">
                  <div className="flex items-center gap-3">
                    <span className="grid size-10 place-items-center rounded-xl bg-primary/10 text-primary"><ApperIcon name="CreditCard" size={19} /></span>
                    <div><h2 className="font-heading text-lg font-bold">Preferred payment method</h2><p className="text-xs text-muted-foreground">Choose a demo preference; no payment details are collected.</p></div>
                  </div>
                  <div className="mt-4 grid gap-3 sm:grid-cols-3">
                    {[
                      { id: 'upi', label: 'UPI', icon: 'Smartphone' },
                      { id: 'card', label: 'Card', icon: 'CreditCard' },
                      { id: 'netbanking', label: 'Net banking', icon: 'Landmark' }
                    ].map((method) => (
                      <button key={method.id} type="button" aria-pressed={paymentMethod === method.id} onClick={() => setPaymentMethod(method.id)} className={`flex min-h-12 items-center gap-2 rounded-xl border px-3 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${paymentMethod === method.id ? 'border-primary bg-primary/5 text-primary' : 'border-border hover:border-primary/50'}`}>
                        <ApperIcon name={method.icon} size={17} />{method.label}
                      </button>
                    ))}
                  </div>
                </section>

                <Button onClick={continueToReview} className="h-12 w-full rounded-xl text-sm font-semibold">Review booking <ApperIcon name="ArrowRight" size={17} className="ml-2" /></Button>
              </div>
            ) : (
              <section className="mt-7 rounded-2xl border border-border bg-card p-5 sm:p-6">
                <div className="flex items-center gap-3">
                  <span className="grid size-11 place-items-center rounded-full bg-primary/10 text-primary"><ApperIcon name="ClipboardCheck" size={21} /></span>
                  <div><h2 className="font-heading text-xl font-bold">Check everything before continuing</h2><p className="text-xs text-muted-foreground">This is a review only. No reservation exists yet.</p></div>
                </div>
                <div className="mt-6 space-y-4 text-sm">
                  <div className="flex justify-between gap-4 border-b border-border pb-3"><span className="text-muted-foreground">Name</span><strong className="text-right">{name}</strong></div>
                  <div className="flex justify-between gap-4 border-b border-border pb-3"><span className="text-muted-foreground">Email</span><strong className="text-right">{email}</strong></div>
                  <div className="flex justify-between gap-4 border-b border-border pb-3"><span className="text-muted-foreground">Mobile</span><strong className="text-right">{phone}</strong></div>
                  <div className="flex justify-between gap-4 border-b border-border pb-3"><span className="text-muted-foreground">Selected seats</span><strong className="text-right">{selectedSeats.join(', ')}</strong></div>
                  <div className="flex justify-between gap-4"><span className="text-muted-foreground">Payment preference</span><strong className="text-right uppercase">{paymentMethod}</strong></div>
                </div>
                <div className="mt-6 rounded-xl border border-border bg-muted p-4 text-sm leading-6">
                  <strong>Demo checkout notice</strong>
                  <p className="mt-1 text-muted-foreground">The payment step is a visual demonstration. It will not open a payment gateway, charge you, reserve seats or issue a ticket.</p>
                </div>
                <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row">
                  <Button variant="outline" onClick={() => setReviewed(false)} className="h-12 flex-1">Edit details</Button>
                  <Button onClick={demoPayment} className="h-12 flex-1">Continue to demo payment <ApperIcon name="ArrowRight" size={16} className="ml-2" /></Button>
                </div>
              </section>
            )}
          </div>

          <aside className="h-fit rounded-2xl border border-border bg-card p-5 lg:sticky lg:top-6">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">Order summary</p>
            <h2 className="mt-3 font-heading text-lg font-bold">{title}</h2>
            <Badge variant="secondary" className="mt-2">{category}</Badge>
            <div className="mt-5 space-y-3 border-b border-border pb-4 text-sm">
              <div className="flex justify-between gap-3"><span className="text-muted-foreground">Sample ticket × {seatCount}</span><span>₹{(basePrice * seatCount).toLocaleString('en-IN')}</span></div>
              <div className="flex justify-between gap-3"><span className="text-muted-foreground">Demo convenience fee</span><span>₹{convenienceFee.toLocaleString('en-IN')}</span></div>
            </div>
            <div className="mt-4 flex items-end justify-between"><span className="text-sm font-semibold">Estimated total</span><strong className="text-2xl">₹{formattedTotal}</strong></div>
            <p className="mt-4 text-xs leading-5 text-muted-foreground">Indicative demo pricing only. Final fares, taxes and fees would be supplied by the booking partner.</p>
            <div className="mt-5 flex items-center gap-2 rounded-lg bg-muted p-3 text-xs leading-5 text-muted-foreground"><ApperIcon name="ShieldCheck" size={17} className="shrink-0" />No payment is collected in this prototype.</div>
          </aside>
        </div>
      </section>
    </main>
  );
}
