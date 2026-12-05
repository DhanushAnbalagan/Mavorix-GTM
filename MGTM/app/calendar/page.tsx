import { PageHeader } from '@/components/shared/primitives'
import { DemoCalendar } from '@/components/calendar/demo-calendar'

export default function CalendarPage() {
  return (
    <div className="mx-auto flex max-w-[1500px] flex-col gap-6">
      <PageHeader
        eyebrow="Demo Calendar"
        title="Booked conversations"
        description="Demos generated from signal-led outreach, with the matched offer and account owner."
      />
      <DemoCalendar />
    </div>
  )
}
