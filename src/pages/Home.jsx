import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/layouts/RootLayout';
import ApperIcon from '@/components/ApperIcon';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';

const categories = [
  { id: 'Flights', label: 'Flights', icon: 'Plane', hint: 'Domestic & international' },
  { id: 'Trains', label: 'Trains', icon: 'TrainFront', hint: 'Across Indian Railways' },
  { id: 'Buses', label: 'Buses', icon: 'BusFront', hint: 'City to city' },
  { id: 'Movies', label: 'Movies', icon: 'Clapperboard', hint: 'Cinema near you' },
  { id: 'Events', label: 'Events', icon: 'Ticket', hint: 'Live shows & experiences' },
  { id: 'Attractions', label: 'Attractions', icon: 'FerrisWheel', hint: 'Parks & experiences' }
];

const sampleListings = [
  { id: 1, category: 'Flights', title: 'Chennai → Mumbai', subtitle: 'Non-stop · 2h 05m · IndiGo', price: '₹5,490', note: 'Popular route', image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=900&q=85', date: 'Daily departures' },
  { id: 2, category: 'Trains', title: 'Chennai → Bengaluru', subtitle: 'Shatabdi Express · Chair Car', price: '₹1,145', note: 'Fast connection', image: 'https://images.unsplash.com/photo-1474487548417-781cb71495f3?auto=format&fit=crop&w=900&q=85', date: 'Check train dates' },
  { id: 3, category: 'Buses', title: 'Coimbatore → Chennai', subtitle: 'AC Sleeper · 8h 30m', price: '₹899', note: 'Evening departures', image: 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=900&q=85', date: 'Multiple operators' },
  { id: 4, category: 'Movies', title: 'Weekend at the movies', subtitle: 'Explore cinemas and new releases', price: 'From ₹180', note: 'This weekend', image: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=900&q=85', date: 'Choose a showtime' },
  { id: 5, category: 'Events', title: 'Live music & comedy', subtitle: 'Discover events in your city', price: 'From ₹499', note: 'Find your next night out', image: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=900&q=85', date: 'Upcoming dates' },
  { id: 6, category: 'Attractions', title: 'A day of adventure', subtitle: 'Theme parks, museums and more', price: 'From ₹350', note: 'Plan a day out', image: 'https://images.unsplash.com/photo-1513883049090-d0b7439799bf?auto=format&fit=crop&w=900&q=85', date: 'Flexible visits' }
];

export const route = {
  path: '/',
  layout: 'public',
  access: 'public'
};

export const nav = {
  label: 'Explore',
  icon: 'Compass',
  order: 1
};

export default function Home() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState('Flights');
  const [origin, setOrigin] = useState('Chennai');
  const [destination, setDestination] = useState('Mumbai');
  const [travelDate, setTravelDate] = useState('');
  const [searchText, setSearchText] = useState('');
  const [selectedListing, setSelectedListing] = useState(null);
  const [showAll, setShowAll] = useState(false);

  const visibleListings = useMemo(() => {
    const matching = sampleListings.filter((item) => {
      const categoryMatch = showAll || item.category === activeCategory;
      const textMatch = !searchText || (item.title + ' ' + item.subtitle + ' ' + item.category).toLowerCase().includes(searchText.toLowerCase());
      return categoryMatch && textMatch;
    });
    return matching.length ? matching : sampleListings.filter((item) => showAll || item.category === activeCategory);
  }, [activeCategory, searchText, showAll]);

  const active = categories.find((item) => item.id === activeCategory);

  function handleSearch() {
    if ((activeCategory === 'Flights' || activeCategory === 'Trains' || activeCategory === 'Buses') && (!origin.trim() || !destination.trim())) {
      toast.error('Add both your starting point and destination.');
      return;
    }
    const params = new URLSearchParams({ category: activeCategory });
    if (activeCategory === 'Flights' || activeCategory === 'Trains' || activeCategory === 'Buses') {
      params.set('from', origin.trim());
      params.set('to', destination.trim());
    } else if (searchText.trim()) {
      params.set('q', searchText.trim());
    }
    if (travelDate) params.set('date', travelDate);
    navigate('/search?' + params.toString());
  }

  function openListing(item) {
    setSelectedListing(item);
  }

  return (
    <main className="min-h-screen overflow-hidden bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b border-border/80 bg-background/95 backdrop-blur">
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a href="/" className="flex items-center gap-2.5" aria-label="TicketHub home">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary text-primary-foreground">
              <ApperIcon name="Ticket" size={22} />
            </span>
            <span className="brand-mark text-xl font-bold tracking-tight">ticket<span className="text-primary">hub</span><span className="text-highlight">.</span></span>
          </a>
          <nav className="hidden items-center gap-7 text-sm font-medium text-muted-foreground md:flex" aria-label="Main navigation">
            <a className="text-foreground transition hover:text-primary" href="#explore">Explore</a>
            <a className="transition hover:text-primary" href="#how-it-works">How it works</a>
            <a className="transition hover:text-primary" href="#categories">Categories</a>
          </nav>
          <div className="flex items-center gap-2">
            <Button asChild variant="ghost" className="hidden gap-2 sm:inline-flex">
              <Link to={user ? '/my-bookings' : '/login?redirect=/my-bookings'}>
                <ApperIcon name="TicketCheck" size={17} />
                My bookings
              </Link>
            </Button>
            {user ? (
              <Button asChild className="gap-2 rounded-full px-4">
                <Link to="/account">
                  <ApperIcon name="UserRound" size={17} />
                  <span>My account</span>
                </Link>
              </Button>
            ) : (
              <Button asChild className="gap-2 rounded-full px-4">
                <Link to="/login">
                  <ApperIcon name="UserRound" size={17} />
                  <span className="hidden sm:inline">Sign in</span>
                  <span className="sm:hidden">Account</span>
                </Link>
              </Button>
            )}
          </div>
        </div>
      </header>

      <section className="relative isolate bg-primary text-primary-foreground">
        <div className="pointer-events-none absolute inset-0 opacity-[0.09]" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)', backgroundSize: '22px 22px' }} />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-4 pb-16 pt-14 sm:px-6 sm:pb-20 sm:pt-20 lg:grid-cols-[1.1fr_.9fr] lg:items-center lg:px-8">
          <div className="max-w-2xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary-foreground/20 bg-primary-foreground/10 px-3 py-1.5 text-xs font-semibold tracking-wide">
              <ApperIcon name="Sparkles" size={14} />
              INDIA'S ALL-IN-ONE TICKET DESTINATION
            </div>
            <h1 className="max-w-2xl text-4xl font-bold leading-[1.12] tracking-[-0.055em] sm:text-5xl lg:text-[3.65rem]">
              Every journey.<br />
              Every experience.<br />
              <span className="text-highlight">One ticket hub.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-primary-foreground/80 sm:text-lg">
              From your next train ride to a movie night or live show, discover the tickets that move you — all in one place.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-primary-foreground/80">
              <span className="flex items-center gap-2"><ApperIcon name="ShieldCheck" size={17} /> One place to plan</span>
              <span className="flex items-center gap-2"><ApperIcon name="CalendarCheck" size={17} /> Easy booking flow</span>
              <span className="flex items-center gap-2"><ApperIcon name="Smartphone" size={17} /> Made for mobile</span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-xl">
            <div className="absolute -right-8 -top-8 h-36 w-36 rounded-full bg-highlight/30 blur-3xl" />
            <div className="relative overflow-hidden rounded-2xl border border-white/20 bg-card p-3 text-card-foreground shadow-2xl shadow-black/15 sm:p-4">
              <div className="flex gap-1 overflow-x-auto pb-3" role="tablist" aria-label="Ticket type">
                {categories.map((category) => (
                  <button
                    key={category.id}
                    role="tab"
                    aria-selected={activeCategory === category.id}
                    onClick={() => { setActiveCategory(category.id); setShowAll(false); }}
                    className={`flex min-w-[76px] flex-1 flex-col items-center gap-1.5 rounded-xl px-2 py-3 text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${activeCategory === category.id ? 'bg-primary text-primary-foreground shadow-sm' : 'text-muted-foreground hover:bg-accent hover:text-foreground'}`}
                  >
                    <ApperIcon name={category.icon} size={19} />
                    {category.label}
                  </button>
                ))}
              </div>
              <div className="rounded-xl bg-muted/70 p-4 sm:p-5">
                <div className="mb-4 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold">{active?.label} booking</p>
                    <p className="mt-0.5 text-xs text-muted-foreground">{active?.hint}</p>
                  </div>
                  <Badge variant="secondary" className="rounded-full">India</Badge>
                </div>
                {(activeCategory === 'Flights' || activeCategory === 'Trains' || activeCategory === 'Buses') ? (
                  <div className="grid gap-3 sm:grid-cols-2">
                    <label className="block">
                      <span className="mb-1.5 block text-xs font-semibold text-muted-foreground">FROM</span>
                      <div className="relative">
                        <ApperIcon name="MapPin" size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                        <Input value={origin} onChange={(event) => setOrigin(event.target.value)} placeholder="Starting city" className="h-12 rounded-lg border-border bg-card pl-9" />
                      </div>
                    </label>
                    <label className="block">
                      <span className="mb-1.5 block text-xs font-semibold text-muted-foreground">TO</span>
                      <div className="relative">
                        <ApperIcon name="MapPin" size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                        <Input value={destination} onChange={(event) => setDestination(event.target.value)} placeholder="Destination city" className="h-12 rounded-lg border-border bg-card pl-9" />
                      </div>
                    </label>
                    <label className="block sm:col-span-2">
                      <span className="mb-1.5 block text-xs font-semibold text-muted-foreground">TRAVEL DATE</span>
                      <Input type="date" value={travelDate} onChange={(event) => setTravelDate(event.target.value)} min={new Date().toISOString().slice(0, 10)} className="h-12 rounded-lg border-border bg-card" />
                    </label>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <label className="block">
                      <span className="mb-1.5 block text-xs font-semibold text-muted-foreground">CITY OR EXPERIENCE</span>
                      <Input value={searchText} onChange={(event) => setSearchText(event.target.value)} placeholder={activeCategory === 'Movies' ? 'Search movies or cinema' : 'Search city, artist or attraction'} className="h-12 rounded-lg border-border bg-card" />
                    </label>
                    <label className="block">
                      <span className="mb-1.5 block text-xs font-semibold text-muted-foreground">DATE</span>
                      <Input type="date" value={travelDate} onChange={(event) => setTravelDate(event.target.value)} min={new Date().toISOString().slice(0, 10)} className="h-12 rounded-lg border-border bg-card" />
                    </label>
                  </div>
                )}
                <Button onClick={handleSearch} className="mt-4 h-12 w-full gap-2 rounded-lg text-sm font-semibold">
                  <ApperIcon name="Search" size={18} />
                  Search {activeCategory.toLowerCase()}
                  <ApperIcon name="ArrowRight" size={17} className="ml-auto" />
                </Button>
                <p className="mt-3 text-center text-[11px] leading-5 text-muted-foreground">Sample experience · Live availability is not connected yet</p>
              </div>
            </div>
            <div className="absolute -bottom-5 -left-5 hidden items-center gap-3 rounded-xl border border-border bg-card px-4 py-3 text-card-foreground shadow-xl sm:flex">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-highlight/10 text-highlight"><ApperIcon name="Heart" size={19} /></span>
              <span><strong className="block text-sm">More plans, less hassle</strong><span className="text-xs text-muted-foreground">Your world, one booking app</span></span>
            </div>
          </div>
        </div>
      </section>

      <section id="categories" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Explore your options</p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">What are you booking today?</h2>
            <p className="mt-2 text-sm text-muted-foreground">Six ways to make your next plan happen.</p>
          </div>
          <button onClick={() => { setShowAll(true); setSearchText(''); document.getElementById('explore')?.scrollIntoView({ behavior: 'smooth' }); }} className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">
            View everything <ApperIcon name="ArrowUpRight" size={16} />
          </button>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {categories.map((category, index) => (
            <button key={category.id} onClick={() => { setActiveCategory(category.id); setShowAll(false); setSearchText(''); document.getElementById('explore')?.scrollIntoView({ behavior: 'smooth' }); }} className="group rounded-xl border border-border bg-card p-4 text-left transition duration-200 hover:-translate-y-1 hover:border-primary/50 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
              <span className={`mb-5 grid h-11 w-11 place-items-center rounded-xl ${index % 2 === 0 ? 'bg-primary/10 text-primary' : 'bg-highlight/10 text-highlight'}`}>
                <ApperIcon name={category.icon} size={21} />
              </span>
              <span className="block font-semibold">{category.label}</span>
              <span className="mt-1 block text-xs leading-5 text-muted-foreground">{category.hint}</span>
              <span className="mt-4 flex items-center gap-1 text-xs font-semibold text-primary opacity-0 transition group-hover:opacity-100">Explore <ApperIcon name="ArrowRight" size={13} /></span>
            </button>
          ))}
        </div>
      </section>

      <section id="explore" className="border-y border-border bg-card/55">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-highlight">Handpicked for you</p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">{showAll ? 'Explore all tickets' : `Explore ${activeCategory.toLowerCase()}`}</h2>
              <p className="mt-2 text-sm text-muted-foreground">A preview of the experiences you’ll be able to book on TicketHub.</p>
            </div>
            <div className="flex w-full gap-2 sm:max-w-sm">
              <div className="relative flex-1">
                <ApperIcon name="Search" size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <Input value={searchText} onChange={(event) => setSearchText(event.target.value)} placeholder="Search destinations or tickets" className="h-10 rounded-full bg-background pl-9" />
              </div>
              <Button variant={showAll ? 'default' : 'outline'} className="rounded-full" onClick={() => setShowAll(!showAll)}>{showAll ? 'All' : 'All types'}</Button>
            </div>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visibleListings.map((item) => (
              <article key={item.id} className="group overflow-hidden rounded-2xl border border-border bg-card transition duration-200 hover:-translate-y-1 hover:shadow-lg">
                <div className="relative h-44 overflow-hidden">
                  <img src={item.image} alt="" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" loading="lazy" />
                  <Badge className="absolute left-3 top-3 rounded-full border-0 bg-card/95 text-card-foreground shadow-sm">{item.category}</Badge>
                  <span className="absolute bottom-3 right-3 rounded-full bg-card/95 px-3 py-1.5 text-xs font-semibold text-card-foreground">{item.note}</span>
                </div>
                <div className="p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-base font-bold tracking-tight">{item.title}</h3>
                      <p className="mt-1 text-sm text-muted-foreground">{item.subtitle}</p>
                    </div>
                    <ApperIcon name="ArrowUpRight" size={18} className="shrink-0 text-muted-foreground transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
                  </div>
                  <div className="mt-5 flex items-end justify-between border-t border-border pt-4">
                    <div><p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">{item.date}</p><p className="mt-1 text-xl font-bold tracking-tight">{item.price}</p></div>
                    <Button variant="outline" className="rounded-full" onClick={() => openListing(item)}>View details <ApperIcon name="ChevronRight" size={15} className="ml-1" /></Button>
                  </div>
                </div>
              </article>
            ))}
          </div>
          {visibleListings.length === 0 && <p className="rounded-xl border border-dashed border-border py-12 text-center text-sm text-muted-foreground">No matching sample listings. Try another search.</p>}
          <p className="mt-5 text-center text-xs text-muted-foreground">Prices and listings shown are illustrative examples, not live offers or guaranteed fares.</p>
        </div>
      </section>

      <section id="how-it-works" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Simple by design</p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">Your plans, in three steps</h2>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">A clear journey from discovery to confirmation, with your bookings together in one account.</p>
        </div>
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {[
            { number: '01', icon: 'Search', title: 'Find your ticket', body: 'Search by destination, date, category or experience.' },
            { number: '02', icon: 'SlidersHorizontal', title: 'Compare your options', body: 'Review schedules, seats, prices and important details.' },
            { number: '03', icon: 'TicketCheck', title: 'Book with confidence', body: 'Complete payment with the provider and keep your booking details together.' }
          ].map((step) => (
            <div key={step.number} className="relative rounded-2xl border border-border bg-card p-6">
              <span className="absolute right-5 top-5 font-mono text-sm font-bold text-muted-foreground/50">{step.number}</span>
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-primary/10 text-primary"><ApperIcon name={step.icon} size={22} /></span>
              <h3 className="mt-5 text-lg font-bold">{step.title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{step.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-4 mb-14 overflow-hidden rounded-2xl bg-foreground text-background sm:mx-6 lg:mx-auto lg:max-w-7xl">
        <div className="grid gap-8 px-6 py-10 sm:px-10 md:grid-cols-[1fr_auto] md:items-center md:py-12">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">One account. Every plan.</p>
            <h2 className="mt-3 max-w-xl text-2xl font-bold leading-tight tracking-tight sm:text-3xl">Make room for more of what you love.</h2>
            <p className="mt-3 max-w-xl text-sm leading-6 text-background/65">TicketHub is being built to bring travel and entertainment booking into one easy experience.</p>
          </div>
          <Button asChild className="h-12 rounded-full bg-primary px-6 text-primary-foreground hover:bg-primary/90">
            <Link to={user ? '/account' : '/signup'}>Get started <ApperIcon name="ArrowRight" size={17} className="ml-2" /></Link>
          </Button>
        </div>
      </section>

      <footer className="border-t border-border bg-card">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 py-8 text-sm sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <a href="/" className="brand-mark text-lg font-bold">ticket<span className="text-primary">hub</span><span className="text-highlight">.</span></a>
          <p className="text-xs text-muted-foreground">© {new Date().getFullYear()} TicketHub. Built for journeys across India.</p>
          <div className="flex flex-wrap gap-5 text-xs text-muted-foreground"><a href="#how-it-works" className="hover:text-foreground">How it works</a><a href="#categories" className="hover:text-foreground">Categories</a><Link to="/integrations" className="hover:text-foreground">Partner integrations</Link><button onClick={() => toast.info('Support contact will be added before launch.')} className="hover:text-foreground">Help & support</button></div>
        </div>
      </footer>

      {selectedListing && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/55 p-0 backdrop-blur-sm sm:items-center sm:p-4" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelectedListing(null); }}>
          <section role="dialog" aria-modal="true" aria-labelledby="listing-title" className="w-full max-w-lg rounded-t-2xl border border-border bg-card p-6 text-card-foreground shadow-2xl sm:rounded-2xl">
            <div className="flex items-start justify-between gap-4">
              <div><Badge variant="secondary">{selectedListing.category}</Badge><h2 id="listing-title" className="mt-3 text-xl font-bold">{selectedListing.title}</h2><p className="mt-1 text-sm text-muted-foreground">{selectedListing.subtitle}</p></div>
              <button aria-label="Close details" onClick={() => setSelectedListing(null)} className="rounded-full p-2 text-muted-foreground hover:bg-accent hover:text-foreground"><ApperIcon name="X" size={18} /></button>
            </div>
            <img src={selectedListing.image} alt="" className="mt-5 h-40 w-full rounded-xl object-cover" />
            <div className="mt-4 flex items-center justify-between"><span className="text-sm text-muted-foreground">Indicative price</span><strong className="text-2xl">{selectedListing.price}</strong></div>
            <div className="mt-4 rounded-xl bg-muted p-4 text-sm leading-6 text-muted-foreground">This is a demonstration listing. Live availability, final pricing, seat selection, payment and ticket confirmation will be provided through authorized booking partners once connected.</div>
            <Button className="mt-5 h-12 w-full rounded-lg" onClick={() => { setSelectedListing(null); toast.info('Live booking partner integration is the next step. No ticket has been booked.'); }}>Continue to booking <ApperIcon name="ArrowRight" size={17} className="ml-2" /></Button>
          </section>
        </div>
      )}
    </main>
  );
}