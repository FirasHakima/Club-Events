import Card from '../ui/Card'
import Badge from '../ui/Badge'
import Button from '../ui/Button'
import FavoriteButton from '../ui/FavoriteButton';

function EventCard({id, title, category , club, date, time, location, spotsLeft, onViewDetails}) {

    const isFull = spotsLeft === 0;
  return (
   
<Card className='flex h-full flex-col gap-3'>
<div className='flex items-center justify-between'>
    <div className='flex gap-2'>
    <Badge>{category}</Badge>
    {isFull && <Badge variant="danger">Full</Badge>}
    </div>
<FavoriteButton eventId={id}></FavoriteButton>
</div>
<div>
    <h3 className='text-lg font-semibold text-foreground'>{title}</h3>
    <p className='text-sm text-muted'>{club}</p>
</div>

<p className='flex text-sm text-muted'> {date} . {time} . {location}</p>

<div className='flex items-center justify-between pt-3 mt-auto'>

<span className={`text-sm font-medium ${isFull ? 'text-danger' : 'text-foreground'}`}>
    {isFull ? 'No spots left' : `${spotsLeft} spots left `}
</span>

<Button size="sm" onClick={onViewDetails}>View details</Button>
</div>


</Card>
  )
}

export default EventCard
