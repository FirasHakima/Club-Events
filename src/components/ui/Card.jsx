

function Card({ children, className= '' }) {

  return (
    <div className={`rounded-xl border border-border bg-white shadow-sm p-6 ${className}`} >
      {children}
    </div>
  )
}

export default Card
