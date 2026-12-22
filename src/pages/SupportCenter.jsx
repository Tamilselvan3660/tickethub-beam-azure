import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import ApperIcon from '@/components/ApperIcon';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export const route = {
  path: '/support',
  layout: 'public',
  access: 'public'
};

const TICKETS_KEY = 'tickethub_demo_support_v1';
const NOTICES_KEY = 'tickethub_demo_notifications_v1';

function read(key) {
  try {
    const value = JSON.parse(window.localStorage.getItem(key) || '[]');
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

export default function SupportCenter() {
  const [tickets, setTickets] = useState([]);
  const [notices, setNotices] = useState([]);
  const [subject, setSubject] = useState('');
  const [category, setCategory] = useState('Booking question');
  const [reference, setReference] = useState('');
  const [message, setMessage] = useState('');
  const [filter, setFilter] = useState('all');
  const [notice, setNotice] = useState('');

  useEffect(() => {
    setTickets(read(TICKETS_KEY));
    setNotices(read(NOTICES_KEY));
  }, []);

  const visible = useMemo(() => tickets.filter((ticket) => filter === 'all' || ticket.status === filter), [tickets, filter]);

  function createTicket(event) {
    event.preventDefault();
    if (!subject.trim() || !message.trim()) return;
    const ticket = {
      id: 'TH-' + Date.now().toString().slice(-8),
      subject: subject.trim(),
      category,
      reference: reference.trim(),
      message: message.trim(),
      status: 'Open',
      createdAt: new Date().toISOString()
    };
    const next = [ticket, ...tickets];
    setTickets(next);
    window.localStorage.setItem(TICKETS_KEY, JSON.stringify(next));
    const nextNotice = {
      id: 'NT-' + Date.now().toString().slice(-8),
      title: 'Support request created',
      detail: ticket.id + ' · ' + ticket.subject,
      createdAt: new Date().toISOString()
    };
    const nextNotices = [nextNotice, ...notices].slice(0, 30);
    setNotices(nextNotices);
    window.localStorage.setItem(NOTICES_KEY, JSON.stringify(nextNotices));
    setSubject('');
    setReference('');
    setMessage('');
    setNotice('Your demo support request was saved in this browser.');
  }

  function updateStatus(id, status) {
    const next = tickets.map((ticket) => ticket.id === id ? { ...ticket, status } : ticket);
    setTickets(next);
    window.localStorage.setItem(TICKETS_KEY, JSON.stringify(next));
  }

  return (
    <main className="min-h-svh bg-background text-foreground">
      <header className="border-b border-border bg-card">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6">
          <Link to="/" className="flex items-center gap-2.5" aria-label="TicketHub home">
            <span className="grid size-9 place-items-center rounded-lg bg-primary text-primary-foreground"><ApperIcon name="Ticket" size={19} /></span>
            <span className="font-heading text-lg font-bold">ticket<span className="text-primary">hub</span><span className="text-highlight">.</span></span>
          </Link>
          <Button asChild variant="ghost" size="sm"><Link to="/my-bookings">My bookings</Link></Button>
        </div>
      </header>
      <section className="mx-auto max-w-5xl px-4 py-9 sm:px-6 sm:py-12">
        <Button asChild variant="ghost" size="sm" className="-ml-3 mb-5"><Link to="/"><ApperIcon name="ArrowLeft" size={16} className="mr-2" />Back to TicketHub</Link></Button>
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Help centre · Phase 08</p>
          <h1 className="mt-2 font-heading text-3xl font-bold tracking-tight sm:text-4xl">How can we help?</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">Create a support request and keep track of its demo status in one place.</p>
        </div>
        <div className="mt-5 flex gap-3 rounded-xl border border-border bg-muted/60 p-4 text-sm leading-6">
          <ApperIcon name="Info" size={19} className="mt-0.5 shrink-0 text-primary" />
          <p><strong>Prototype notice:</strong> requests and notifications are stored only in this browser. No support agent receives them, and no email or SMS is sent.</p>
        </div>
        <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(280px,.85fr)]">
          <Card className="rounded-2xl shadow-none">
            <CardContent className="p-5 sm:p-6">
              <div className="mb-5 flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-xl bg-primary/10 text-primary"><ApperIcon name="MessageSquareText" size={20} /></span>
                <div><h2 className="font-heading text-xl font-bold">New support request</h2><p className="text-xs text-muted-foreground">Tell us what you need help with.</p></div>
              </div>
              <form onSubmit={createTicket} className="space-y-4">
                <div><label htmlFor="support-subject" className="mb-1.5 block text-sm font-medium">Subject *</label><Input id="support-subject" value={subject} onChange={(event) => setSubject(event.target.value)} placeholder="e.g. Question about my booking" required /></div>
                <div><label className="mb-1.5 block text-sm font-medium">Request type</label><Select value={category} onValueChange={setCategory}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent><SelectItem value="Booking question">Booking question</SelectItem><SelectItem value="Cancellation request">Cancellation request</SelectItem><SelectItem value="Refund question">Refund question</SelectItem><SelectItem value="Payment issue">Payment issue</SelectItem><SelectItem value="Other">Other</SelectItem></SelectContent></Select></div>
                <div><label htmlFor="support-reference" className="mb-1.5 block text-sm font-medium">Booking reference (optional)</label><Input id="support-reference" value={reference} onChange={(event) => setReference(event.target.value)} placeholder="TH-XXXXXXXX" /></div>
                <div><label htmlFor="support-message" className="mb-1.5 block text-sm font-medium">Message *</label><Textarea id="support-message" value={message} onChange={(event) => setMessage(event.target.value)} placeholder="Describe the issue or request..." rows={5} required /></div>
                <Button type="submit" className="w-full sm:w-auto"><ApperIcon name="Send" size={16} className="mr-2" />Save support request</Button>
                {notice && <p role="status" className="text-sm text-highlight">{notice}</p>}
              </form>
            </CardContent>
          </Card>
          <div className="space-y-6">
            <Card className="rounded-2xl shadow-none">
              <CardContent className="p-5">
                <div className="flex items-center justify-between"><h2 className="font-heading text-lg font-bold">Notifications</h2><Badge variant="outline">{notices.length} saved</Badge></div>
                {notices.length ? <div className="mt-4 space-y-3">{notices.slice(0, 5).map((item) => <div key={item.id} className="flex gap-3 border-b border-border pb-3 last:border-0 last:pb-0"><ApperIcon name="Bell" size={17} className="mt-0.5 text-primary" /><div className="min-w-0"><p className="text-sm font-medium">{item.title}</p><p className="mt-1 text-xs text-muted-foreground">{item.detail}</p><p className="mt-1 text-[11px] text-muted-foreground">{new Date(item.createdAt).toLocaleString()}</p></div></div>)}</div> : <p className="mt-4 text-sm text-muted-foreground">Your saved demo notifications will appear here.</p>}
              </CardContent>
            </Card>
            <Card className="rounded-2xl shadow-none">
              <CardContent className="p-5">
                <div className="flex items-center gap-2"><ApperIcon name="LifeBuoy" size={18} className="text-primary" /><h2 className="font-heading text-lg font-bold">Support guidance</h2></div>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">Include your booking reference and a clear description. Cancellation and refund requests shown here are demonstrations only and do not change a real reservation or payment.</p>
              </CardContent>
            </Card>
          </div>
        </div>
        <section className="mt-9">
          <div className="flex flex-wrap items-end justify-between gap-3"><div><h2 className="font-heading text-2xl font-bold">Your support requests</h2><p className="mt-1 text-sm text-muted-foreground">{tickets.length} saved in this browser</p></div><Select value={filter} onValueChange={setFilter}><SelectTrigger className="w-40"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="all">All requests</SelectItem><SelectItem value="Open">Open</SelectItem><SelectItem value="In review">In review</SelectItem><SelectItem value="Resolved (demo)">Resolved (demo)</SelectItem></SelectContent></Select></div>
          <div className="mt-4 space-y-3">
            {visible.length ? visible.map((ticket) => <Card key={ticket.id} className="rounded-xl shadow-none"><CardContent className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between"><div className="min-w-0"><div className="flex flex-wrap items-center gap-2"><h3 className="font-semibold">{ticket.subject}</h3><Badge variant="outline">{ticket.status}</Badge></div><p className="mt-1 text-xs text-muted-foreground">{ticket.id} · {ticket.category} · {new Date(ticket.createdAt).toLocaleString()}</p>{ticket.reference && <p className="mt-1 text-xs text-muted-foreground">Booking: {ticket.reference}</p>}<p className="mt-2 whitespace-pre-wrap text-sm text-muted-foreground">{ticket.message}</p></div><Select value={ticket.status} onValueChange={(value) => updateStatus(ticket.id, value)}><SelectTrigger className="w-full sm:w-44"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="Open">Open</SelectItem><SelectItem value="In review">In review</SelectItem><SelectItem value="Resolved (demo)">Resolved (demo)</SelectItem></SelectContent></Select></CardContent></Card>) : <Card className="rounded-xl border-dashed shadow-none"><CardContent className="py-10 text-center"><ApperIcon name="Inbox" size={25} className="mx-auto text-muted-foreground" /><p className="mt-3 text-sm font-medium">No support requests yet</p><p className="mt-1 text-xs text-muted-foreground">Use the form above to create your first request.</p></CardContent></Card>}
          </div>
        </section>
      </section>
    </main>
  );
}