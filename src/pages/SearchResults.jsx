import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import ApperIcon from '@/components/ApperIcon';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';

export const route = {
  path: '/search',
  layout: 'public',
  access: 'public'
};

const categories = ['Flights', 'Trains', 'Buses', 'Movies', 'Events', 'Attractions'];

const listings = [
  { id: 1, category: 'Flights', title: 'Chennai to Mumbai', subtitle: 'IndiGo · Non-stop · 2h 05m', price: 5490, location: 'Chennai', destination: 'Mumbai', date: 'Daily departures', image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=900&q=85', detail: 'A convenient non-stop sample flight between two major Indian cities.' },
  { id: 2, category: 'Flights', title: 'Coimbatore to Bengaluru', subtitle: 'Sample air route · 1h 10m', price: 3890, location: 'Coimbatore', destination: 'Bengaluru', date: 'Daily departures', image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=900&q=85', detail: 'A short regional route example for business and weekend travel.' },
  { id: 3, category: 'Trains', title: 'Chennai to Bengaluru', subtitle: 'Shatabdi Express · Chair Car', price: 1145, location: 'Chennai', destination: 'Bengaluru', date: 'Check train dates', image: 'https://images.unsplash.com/photo-1474487548417-781cb71495f3?auto=format&fit=crop&w=900&q=85', detail: 'A sample intercity rail journey. Train numbers and seat inventory are not live.' },
  { id: 4, category: 'Trains', title: 'Coimbatore to Chennai', subtitle: 'Intercity rail · AC options', price: 760, location: 'Coimbatore', destination: 'Chennai', date: 'Check train dates', image: 'https://images.unsplash.com/photo-1474487548417-781cb71495f3?auto=format&fit=crop&w=900&q=85', detail: 'Compare a sample rail journey from western Tamil Nadu to Chennai.' },
  { id: 5, category: 'Buses', title: 'Coimbatore to Chennai', subtitle: 'AC Sleeper · Overnight', price: 899, location: 'Coimbatore', destination: 'Chennai', date: 'Evening departures', image: 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=900&q=85', detail: 'A sample overnight coach option with indicative pricing only.' },
  { id: 6, category: 'Buses', title: 'Erode to Bengaluru', subtitle: 'AC Seater · 5h 30m', price: 650, location: 'Erode', destination: 'Bengaluru', date: 'Multiple operators', image: 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=900&q=85', detail: 'A sample regional bus route for exploring the booking experience.' },
  { id: 7, category: 'Movies', title: 'New releases this weekend', subtitle: 'Cinema · Tamil, English and more', price: 180, location: 'Chennai', destination: '', date: 'Choose a showtime', image: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=900&q=85', detail: 'Browse a sample cinema experience. Movie schedules and seats are not connected.' },
  { id: 8, category: 'Movies', title: 'Family movie night', subtitle: 'Cinema · All-ages picks', price: 220, location: 'Coimbatore', destination: '', date: 'Choose a showtime', image: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=900&q=85', detail: 'A sample family cinema listing with an indicative starting price.' },
  { id: 9, category: 'Events', title: 'Live music & comedy', subtitle: 'Live entertainment · Weekend', price: 499, location: 'Chennai', destination: '', date: 'Upcoming dates', image: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=900&q=85', detail: 'Discover a sample live entertainment event. Venue and date are illustrative.' },
  { id: 10, category: 'Events', title: 'The indie music showcase', subtitle: 'Live music · Evening show', price: 699, location: 'Bengaluru', destination: '', date: 'Upcoming dates', image: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=900&q=85', detail: 'A sample music event card to demonstrate event discovery.' },
  { id: 11, category: 'Attractions', title: 'A day of adventure', subtitle: 'Theme parks and family experiences', price: 350, location: 'Chennai', destination: '', date: 'Flexible visits', image: 'https://images.unsplash.com/photo-1513883049090-d0b7439799bf?auto=format&fit=crop&w=900&q=85', detail: 'A sample attraction pass with a starting price for the demo.' },
  { id: 12, category: 'Attractions', title: 'Museums and heritage trails', subtitle: 'Culture · Guided experiences', price: 250, location: 'Coimbatore', destination: '', date: 'Flexible visits', image: 'https://images.unsplash.com/photo-1566127992631-137a642a90f4?auto=format&fit=crop&w=900&q=85', detail: 'Explore a sample culture and heritage experience.' }
];

export default function SearchResults() {
  const [params, setParams] = useSearchParams();
  const [selected, setSelected] = useState(null);
  const [sort, setSort] = useState('recommended');
  const [maxPrice, setMaxPrice] = useState('10000');
  const category = params.get('category') || 'Flights';
  const from = params.get('from') || '';
  const to = params.get('to') || '';
  const date = params.get('date') || '';
  const query = params.get('q') || '';

  const results = useMemo(() => {
    let rows = listings.filter((item) => {
      const categoryMatch = item.category === category;
      const routeMatch = !from || item.location.toLowerCase().includes(from.toLowerCase());
      const destinationMatch = !to || !item.destination || item.destination.toLowerCase().includes(to.toLowerCase());
      const textMatch = !query || (item.title + ' ' + item.subtitle + ' ' + item.location).toLowerCase().includes(query.toLowerCase());
      return categoryMatch && routeMatch && destinationMatch && textMatch && item.price <= Number(maxPrice || 10000);
    });
    if (sort === 'price-low') rows = [...rows].sort((a, b) => a.price - b.price);
    if (sort === 'price-high') rows = [...rows].sort((a, b) => b.price - a.price);
    return rows;
  }, [category, from, to, query, maxPrice, sort]);

  function updateParam(key, value) {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next);
  }

  return (
    <main className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border bg-card">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link to="/" className="flex items-center gap-2.5" aria-label="TicketHub home">
            <span className="grid size-9 place-items-center rounded-lg bg-primary text-primary-foreground"><ApperIcon name="Ticket" size={19} /></span>
            <span className="brand-mark text-lg font-bold">ticket<span className="text-primary">hub</span><span className="text-highlight">.</span></span>
          </Link>
          <Button asChild variant="ghost" size="sm"><Link to="/my-bookings"><ApperIcon name="TicketCheck" size={16} className="mr-2" />My bookings</Link></Button>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Button asChild variant="ghost" size="sm" className="-ml-3 mb-4"><Link to="/"><ApperIcon name="ArrowLeft" size={16} className="mr-2" />Back to explore</Link></Button>
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">TicketHub discovery</p>
            <h1 className="mt-2 font-heading text-3xl font-bold tracking-tight sm:text-4xl">{category} results</h1>
            <p className="mt-2 text-sm text-muted-foreground">{from ? from + (to ? ' → ' + to : '') : 'Explore sample options across India'}{date ? ' · ' + date : ''}</p>
          </div>
          <Badge variant="outline" className="w-fit rounded-full px-3 py-1">Demo listings · Not live inventory</Badge>
        </div>

        <div className="mt-7 grid gap-3 rounded-2xl border border-border bg-card p-4 sm:grid-cols-2 lg:grid-cols-4">
          <label className="text-xs font-semibold text-muted-foreground">CATEGORY
            <select value={category} onChange={(event) => updateParam('category', event.target.value)} className="mt-2 h-11 w-full rounded-lg border border-input bg-background px-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
              {categories.map((item) => <option key={item} value={item}>{item}</option>)}
            </select>
          </label>
          <label className="text-xs font-semibold text-muted-foreground">FROM / CITY
            <Input value={from} onChange={(event) => updateParam('from', event.target.value)} placeholder="e.g. Chennai" className="mt-2 h-11" />
          </label>
          <label className="text-xs font-semibold text-muted-foreground">TO
            <Input value={to} onChange={(event) => updateParam('to', event.target.value)} placeholder="e.g. Bengaluru" className="mt-2 h-11" />
          </label>
          <label className="text-xs font-semibold text-muted-foreground">DATE
            <Input type="date" value={date} onChange={(event) => updateParam('date', event.target.value)} className="mt-2 h-11" />
          </label>
          <label className="text-xs font-semibold text-muted-foreground sm:col-span-2">KEYWORD
            <Input value={query} onChange={(event) => updateParam('q', event.target.value)} placeholder="Search route, movie, event or attraction" className="mt-2 h-11" />
          </label>
          <label className="text-xs font-semibold text-muted-foreground">MAXIMUM PRICE
            <select value={maxPrice} onChange={(event) => setMaxPrice(event.target.value)} className="mt-2 h-11 w-full rounded-lg border border-input bg-background px-3 text-sm text-foreground">
              <option value="10000">Any price</option>
              <option value="500">Up to ₹500</option>
              <option value="1000">Up to ₹1,000</option>
              <option value="3000">Up to ₹3,000</option>
              <option value="6000">Up to ₹6,000</option>
            </select>
          </label>
          <label className="text-xs font-semibold text-muted-foreground">SORT BY
            <select value={sort} onChange={(event) => setSort(event.target.value)} className="mt-2 h-11 w-full rounded-lg border border-input bg-background px-3 text-sm text-foreground">
              <option value="recommended">Recommended</option>
              <option value="price-low">Price: low to high</option>
              <option value="price-high">Price: high to low</option>
            </select>
          </label>
        </div>

        <div className="mt-7 flex items-center justify-between gap-3">
          <p className="text-sm text-muted-foreground"><strong className="text-foreground">{results.length}</strong> sample options</p>
          <Button variant="outline" size="sm" onClick={() => { setMaxPrice('10000'); setSort('recommended'); setParams({ category }); }}>Clear filters</Button>
        </div>

        {results.length ? (
          <div className="mt-4 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {results.map((item) => (
              <article key={item.id} className="overflow-hidden rounded-2xl border border-border bg-card transition hover:-translate-y-1 hover:shadow-lg">
                <div className="relative h-44 overflow-hidden">
                  <img src={item.image} alt="" className="h-full w-full object-cover" loading="lazy" />
                  <Badge className="absolute left-3 top-3 rounded-full">{item.category}</Badge>
                </div>
                <div className="p-5">
                  <h2 className="font-heading text-lg font-bold">{item.title}</h2>
                  <p className="mt-1 text-sm text-muted-foreground">{item.subtitle}</p>
                  <div className="mt-4 flex items-end justify-between gap-3">
                    <div><p className="text-xs text-muted-foreground">Indicative price</p><p className="text-xl font-bold">₹{item.price.toLocaleString('en-IN')}</p></div>
                    <Button onClick={() => setSelected(item)} className="rounded-full">View details <ApperIcon name="ArrowRight" size={15} className="ml-2" /></Button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-6 rounded-2xl border border-dashed border-border bg-card px-6 py-14 text-center">
            <ApperIcon name="SearchX" size={34} className="mx-auto text-muted-foreground" />
            <h2 className="mt-4 font-heading text-xl font-bold">No sample results match</h2>
            <p className="mt-2 text-sm text-muted-foreground">Try another city, keyword or price range.</p>
            <Button variant="outline" className="mt-5" onClick={() => { setMaxPrice('10000'); setParams({ category }); }}>Reset search</Button>
          </div>
        )}
      </section>

      {selected && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-0 backdrop-blur-sm sm:items-center sm:p-4" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelected(null); }}>
          <section role="dialog" aria-modal="true" aria-labelledby="result-title" className="w-full max-w-lg rounded-t-2xl border border-border bg-card p-6 shadow-2xl sm:rounded-2xl">
            <div className="flex items-start justify-between gap-4">
              <div><Badge variant="secondary">{selected.category}</Badge><h2 id="result-title" className="mt-3 font-heading text-xl font-bold">{selected.title}</h2><p className="mt-1 text-sm text-muted-foreground">{selected.subtitle}</p></div>
              <button aria-label="Close details" onClick={() => setSelected(null)} className="rounded-full p-2 hover:bg-accent"><ApperIcon name="X" size={18} /></button>
            </div>
            <p className="mt-4 text-sm leading-6 text-muted-foreground">{selected.detail}</p>
            <div className="mt-4 flex justify-between border-y border-border py-4"><span className="text-sm text-muted-foreground">Indicative starting price</span><strong className="text-xl">₹{selected.price.toLocaleString('en-IN')}</strong></div>
            <div className="mt-4 rounded-xl bg-muted p-4 text-sm leading-6 text-muted-foreground">Demo only. Live schedules, availability, final fares, seat selection, payment and ticket confirmation are not connected. No reservation will be made.</div>
            <Button asChild className="mt-5 w-full"><Link to={"/checkout?category=" + encodeURIComponent(selected.category) + "&title=" + encodeURIComponent(selected.title) + "&price=" + selected.price}>Continue to checkout <ApperIcon name="ArrowRight" size={16} className="ml-2" /></Link></Button>
          </section>
        </div>
      )}
    </main>
  );
}
