import { CalendarDays, Ticket, Users } from 'lucide-react'

const cards = [
  {
    title: 'Total Events',
    value: '142',
    growth: '+12% from last month',
    icon: CalendarDays,
  },
  {
    title: 'Total Bookings',
    value: '3,847',
    growth: '+23% from last month',
    icon: Ticket,
  },
  {
    title: 'Total Users',
    value: '1,234',
    growth: '+8% from last month',
    icon: Users,
  },
]

export function DashboardPage() {
  return (
    <section>
      <h1 className="page-title">Dashboard Overview</h1>
      <div className="stats-grid">
        {cards.map(({ title, value, growth, icon: Icon }) => (
          <article className="stat-card" key={title}>
            <div className="stat-head">
              <p>{title}</p>
              <div className="stat-icon">
                <Icon size={20} />
              </div>
            </div>
            <h2>{value}</h2>
            <p className="stat-growth">{growth}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
