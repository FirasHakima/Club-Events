
const Badge = ({variant = 'primary', children}) => {

const variantStyles = {
         primary: 'bg-primary-soft text-primary',
         success: 'bg-success-soft text-success',
         danger: 'bg-danger-soft text-danger',
         neutral: 'border border-border bg-background text-muted'
}
  return (
    <span className={`inline-flex  w-fit items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${variantStyles[variant]}`}>
      
      {children}
    </span>
  )
}

export default Badge
