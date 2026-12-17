import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Link, useNavigate } from 'react-router-dom'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'
import Input from '../components/ui/Input'
import Select from '../components/ui/Select'
import { categories, clubs } from '../data/events'
import { API_URL } from '../api'

const eventSchema = z.object({
  title: z.string().min(3, 'Title must be at least 3 characters'),
  club: z.string().min(1, 'Choose a club'),
  category: z.string().min(1, 'Choose a category'),
  date: z.string().min(1, 'Date is required'),
  time: z.string().min(1, 'Time is required'),
  location: z.string().min(1, 'Location is required'),
  capacity: z.coerce.number().int().min(1, 'At least 1 spot'),
  description: z.string().min(10, 'Description must be at least 10 characters'),
})

function Textarea({ label, name, error, ...rest }) {
  return (
    <div className='flex flex-col gap-1'>
      <label htmlFor={name} className='text-sm font-medium text-foreground'>{label}</label>
      <textarea
      id={name}
      name={name}
      rows={3}
      className={`w-full rounded-lg border bg-white px-3 py-2 focus:outline-none focus:ring-2 ${error ? 'border-danger focus:ring-danger/30' : 'border-border focus:border-primary focus:ring-primary/30'}`}
      {...rest}
      />
      {error && <p className='text-sm text-danger'>{error}</p>}
    </div>
  )
}

function CreateEventPage() {

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(eventSchema) })

  const navigate = useNavigate()
  const [submitError, setSubmitError] = useState(null)

  const eventCategories = categories.filter((category) => category !== 'All')

  const onSubmit = async (data) => {
    setSubmitError(null)
    try {
      const response = await fetch(`${API_URL}/events`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, spotsLeft: data.capacity }),
      })
      if (!response.ok) {
        throw new Error('Could not publish the event')
      }
      navigate('/events')
    } catch {
      setSubmitError('Could not publish the event')
    }
  }

  return (
    <div className='mx-auto max-w-5xl p-8'>

      <nav className='mb-4 text-sm'>
        <Link to='/events' className='text-primary hover:underline'>Events</Link>
        <span className='mx-2 text-muted'>/</span>
        <span className='text-muted'>Create an event</span>
      </nav>

      <Card className='max-w-xl'>
        <form onSubmit={handleSubmit(onSubmit)} className='flex flex-col gap-4'>
          <div>
            <h1 className='text-2xl font-bold'>Create an event</h1>
            <p className='mt-1 text-sm text-muted'>Students can register as soon as you publish.</p>
          </div>

          <Input label='Title' error={errors.title?.message} {...register('title')} />

          <div className='grid grid-cols-2 gap-4'>
            <Select label='Club' placeholder='Choose a club' options={clubs} error={errors.club?.message} {...register('club')} />
            <Select label='Category' placeholder='Choose a category' options={eventCategories} error={errors.category?.message} {...register('category')} />
            <Input label='Date' type='date' error={errors.date?.message} {...register('date')} />
            <Input label='Time' type='time' error={errors.time?.message} {...register('time')} />
            <Input label='Location' error={errors.location?.message} {...register('location')} />
            <Input label='Number of spots' type='number' error={errors.capacity?.message} {...register('capacity')} />
          </div>

          <Textarea label='Description' error={errors.description?.message} {...register('description')} />

          {submitError && <p className='text-sm text-danger'>{submitError}</p>}

          <div className='flex justify-end gap-3'>
            <Button variant='secondary' onClick={() => navigate('/events')}>Cancel</Button>
            <Button type='submit' disabled={isSubmitting}>
              {isSubmitting ? 'Publishing...' : 'Publish event'}
            </Button>
          </div>
        </form>
      </Card>

    </div>
  )
}

export default CreateEventPage
