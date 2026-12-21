import { Link } from 'react-router-dom';
import ApperIcon from '@/components/ApperIcon';
import { APP_CONFIG } from '@/config/app.config';

export default function AuthLayout({ children, title, description, icon }) {
  return (
    <main className="relative flex min-h-svh flex-col items-center justify-center overflow-x-hidden bg-background px-4 py-12">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-2 bg-primary" />
      <div className="pointer-events-none absolute -left-24 top-20 size-64 rounded-full bg-highlight/10 blur-3xl" />
      <div className="relative w-full max-w-[28rem]">
        <Link to="/" className="mb-8 flex items-center justify-center gap-2.5" aria-label="TicketHub home">
          <span className="grid size-11 place-items-center rounded-xl bg-primary text-primary-foreground shadow-sm">
            <ApperIcon name={icon ?? APP_CONFIG.icon} size={23} />
          </span>
          <span className="font-heading text-2xl font-bold tracking-tight">ticket<span className="text-primary">hub</span><span className="text-highlight">.</span></span>
        </Link>
        <section className="rounded-2xl border border-border bg-card p-6 shadow-lg sm:p-8">
          <div className="mb-7 text-center">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-primary">Your plans, together</p>
            <h1 className="font-heading text-2xl font-bold tracking-tight">{title}</h1>
            {description && <p className="mt-2 text-sm leading-6 text-muted-foreground">{description}</p>}
          </div>
          {children}
        </section>
        <p className="mt-6 text-center text-xs text-muted-foreground">One account for travel, movies, events and more.</p>
      </div>
    </main>
  );
}
