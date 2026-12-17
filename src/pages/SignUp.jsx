import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useNavigate } from 'react-router-dom'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'
import Input from '../components/ui/Input'
import { useState } from 'react'
import { createUser, findUserByEmail } from '../services/userService'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'

const signUpSchema = z.object({
  lastname: z.string().min(1, 'Last name is required'),
  firstname: z.string().min(1, 'First name is required'),
  email: z.email('Enter a valid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
})

function SignUp() {

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(signUpSchema) })

  const navigate = useNavigate()
  const { login } = useAuth()
  const { showToast } = useToast()
  const [submitError, setSubmitError] = useState(null)

  // The password is validated but never stored: the fake API is not a safe place for it.
  const onSubmit = async ({ password: _password, ...profile }) => {
    void _password
    setSubmitError(null)
    try {
      const existing = await findUserByEmail(profile.email)
      const user = existing ?? (await createUser(profile))
      login(user)
      showToast(`Welcome, ${user.firstname}`)
      navigate('/events')
    } catch {
      setSubmitError('Could not create your account. Is the API running?')
    }
  }

  return (
    <div className='mx-auto max-w-md p-8'>
      <Card>
      <form onSubmit={handleSubmit(onSubmit)} className='flex flex-col gap-4'>
        <div>
          <h1 className='text-2xl font-bold'>Create account</h1>
          <p className='mt-1 text-sm text-muted'>Sign up to register for club events.</p>
        </div>
<Input
label="Last name"
placeholder="Enter your last name"
error={errors.lastname?.message}
{...register('lastname')}
/>
<Input
label="First name"
placeholder="Enter your first name"
error={errors.firstname?.message}
{...register('firstname')}
/>
<Input
label="Email"
type="email"
placeholder="Enter your email"
error={errors.email?.message}
{...register('email')}
/>
<Input
label="Password"
type="password"
placeholder="Enter your password"
error={errors.password?.message}
{...register('password')}
/>

{submitError && <p className='text-sm text-danger'>{submitError}</p>}
<Button
type="submit"
variant="primary"
disabled={isSubmitting}
>
  {isSubmitting ? 'Signing up...' : 'Sign up'}
</Button>
</form>
      </Card>
    </div>
  )
}

export default SignUp
