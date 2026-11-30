import { BarChart3, Building2, Cpu, Film, LayoutGrid, CalendarClock, CalendarOff, ChevronRight, Clapperboard, Image as ImageIcon, MessageSquareQuote } from 'lucide-react'
import AdminLayout from '../components/AdminLayout'
import { Link } from '../components/ui'
import { ADMIN_PATHS } from '../navigation'

// Website settings grouped by area/page. Add an item to its group for each new settings page.
const SETTING_GROUPS = [
  {
    title: 'Home page',
    items: [
      {
        to: ADMIN_PATHS.siteVideos,
        icon: Clapperboard,
        title: 'Website videos',
        description: 'The welcome intro video and the home page header video',
      },
      {
        to: ADMIN_PATHS.homeStats,
        icon: BarChart3,
        title: 'Home page stats',
        description: 'The numbers in the home page header, e.g. "15,000+ Total Successful Operations"',
      },
      {
        to: ADMIN_PATHS.procedures,
        icon: LayoutGrid,
        title: 'Home procedures',
        description: 'The "Advanced Surgical Procedures" cards on the home page: images, text and links',
      },
      {
        to: ADMIN_PATHS.testimonials,
        icon: MessageSquareQuote,
        title: "Patients' Stories",
        description: 'Patient reviews and photos shown on the home page and selected speciality pages',
      },
    ],
  },
  {
    title: 'Speciality pages',
    items: [
      {
        to: ADMIN_PATHS.specialityVideos,
        icon: Film,
        title: 'Speciality videos',
        description: 'The video on each speciality page, e.g. Hernia, Laparoscopic surgery, Urology',
      },
      {
        to: ADMIN_PATHS.specialityEquipment,
        icon: Cpu,
        title: 'Speciality equipment',
        description: 'The "Equipment We Use" section heading and machines on each speciality page',
      },
    ],
  },
  {
    title: 'Pages & contact form',
    items: [
      {
        to: ADMIN_PATHS.pageBanners,
        icon: ImageIcon,
        title: 'Page banners',
        description: 'The image at the top of each page, e.g. About us, Our doctors, Cancer surgery',
      },
      {
        to: ADMIN_PATHS.departments,
        icon: Building2,
        title: 'Departments',
        description: 'The "Department / Specialty" options on the website\'s contact form',
      },
    ],
  },
  {
    title: 'Appointments',
    items: [
      {
        to: ADMIN_PATHS.slotPlans,
        icon: CalendarClock,
        title: 'Slot plans',
        description: 'Reusable appointment hours and slot settings, assigned to many doctors at once',
      },
      {
        to: ADMIN_PATHS.leaves,
        icon: CalendarOff,
        title: 'Leave & holidays',
        description: 'Block appointment slots when a doctor is away or the hospital is closed',
      },
    ],
  },
]

export default function SettingsView({ path }) {
  return (
    <AdminLayout path={path} title="Settings">
      <div className="mx-auto max-w-6xl space-y-7">
        {SETTING_GROUPS.map((group) => (
          <section key={group.title} className="space-y-3">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500">{group.title}</h2>
            <div className="grid gap-4 md:grid-cols-2">
              {group.items.map(({ to, icon: Icon, title, description }) => (
                <Link
                  key={to}
                  to={to}
                  className="flex h-full items-center gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-colors hover:border-[#0091da]"
                >
                  <span className="shrink-0 rounded-lg bg-[#003a70]/10 p-2.5 text-[#003a70]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-semibold text-slate-900">{title}</span>
                    <span className="block text-sm text-slate-500">{description}</span>
                  </span>
                  <ChevronRight className="h-5 w-5 shrink-0 text-slate-400" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>
    </AdminLayout>
  )
}
