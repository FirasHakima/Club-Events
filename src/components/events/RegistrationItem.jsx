import Card from '../ui/Card'
import Badge from '../ui/Badge'
import Button from '../ui/Button'

// Child -> parent: onCancel / onView are callbacks provided by the page.
function RegistrationItem({ event, onCancel, onView, isBusy }) {
  return (
    <Card className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <Badge>{event.category}</Badge>
        <h2 className="mt-2 text-lg font-semibold">{event.title}</h2>
        <p className="text-sm text-muted">{event.club} · {event.date} · {event.time} · {event.location}</p>
      </div>
      <div className="flex gap-2">
        <Button size="sm" variant="secondary" onClick={() => onView(event.id)}>View details</Button>
        <Button size="sm" variant="danger" disabled={isBusy} onClick={() => onCancel(event.id)}>Cancel</Button>
      </div>
    </Card>
  )
}

export default RegistrationItem
