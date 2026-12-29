import PageHeader from '../components/PageHeader'
import { Media } from '../components/Art'
import CtaBand from '../components/CtaBand'
import { Words } from '../components/Fx'

const u = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=80`

const groups = [
  {
    name: 'Business management solutions',
    items: [
      ['Inventory Management Software', 'Manage stock, purchases, suppliers, product movement and inventory reports.', 'photo-1586528116311-ad8dd3c8310d'],
      ['Billing Software', 'Simplify billing, invoicing, barcode scanning, payments, accounts and business reports.', 'photo-1556742111-a301076d9d18'],
      ['Shop Management Software', 'Manage shop operations, sales, employees, stock and daily business activities.', 'photo-1441986300917-64674bd600d8'],
      ['HRMS', 'Manage employees, attendance, leave, payroll and HR operations.', 'photo-1521737604893-d14cc237f11d'],
    ],
  },
  {
    name: 'Digital and industry solutions',
    items: [
      ['E-Commerce Platform', 'Build and manage online stores, products, orders, customers and payments.', 'photo-1563013544-824ae1b704d3'],
      ['School ERP', 'Manage admissions, students, teachers, attendance, examinations, fees and school administration.', 'photo-1503676260728-1c00da094a0b'],
      ['Clinical Management Software', 'Manage patient registrations, appointments, consultations, billing and clinic operations.', 'photo-1519494026892-80bbd2d6fd0d'],
      ['Construction Management Software', 'Manage projects, site activities, materials, labour, expenses and project progress.', 'photo-1504307651254-35680f356dfd'],
    ],
  },
]

export default function Projects() {
  return (
    <>
      <PageHeader crumb="Our Innovations" art="dash" title="Software we _have _built." text="Real-time solutions for business and industry." />
      {groups.map((g) => (
        <section key={g.name} className="w-full px-4 py-10 lg:px-10">
          <Words text={g.name} className="font-display text-2xl font-semibold text-ink" />
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {g.items.map(([title, text, id]) => (
              <div key={title} className="card group overflow-hidden rounded-3xl">
                <div className="aspect-[16/10] overflow-hidden">
                  <div className="h-full transition-transform duration-700 group-hover:scale-110"><Media item={{ title, image: u(id) }} /></div>
                </div>
                <div className="p-5">
                  <h3 className="font-display text-base font-semibold text-ink">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink/60">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      ))}
      <CtaBand />
    </>
  )
}