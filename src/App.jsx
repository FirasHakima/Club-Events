
import { Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/layout/Layout'
import EventsPage from './pages/EventsPage'
import SignUp from './pages/SignUp'
import NotFoundPage from './pages/NotFoundPage'
import EventDetailsPage from './pages/EventDetailsPage'
import RegistrationsPage from './pages/RegistrationsPage'
import CreateEventPage from './pages/CreateEventPage'

function App() {

  return (
  <Routes>
    <Route element={ <Layout></Layout>}>
    <Route path='/' element={<Navigate to='/events' replace />} />
    <Route path='/events' element={<EventsPage />} />
    <Route  path='/signup' element={<SignUp></SignUp>}/>
    <Route  path='/registrations' element={<RegistrationsPage></RegistrationsPage>}/>
    <Route path='/events/new' element={<CreateEventPage />} />
    <Route path='/events/:id' element={<EventDetailsPage></EventDetailsPage>} />
    <Route path='*' element={<NotFoundPage></NotFoundPage>} />
    </Route>
  </Routes>
  )
}

export default App
