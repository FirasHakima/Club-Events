function Button({ children, type = 'button', variant = 'primary', size = 'md', onClick, ...rest }) {
  const variants = {
    primary: 'bg-primary text-white hover:opacity-90',
    secondary: 'bg-white border border-border text-foreground hover:bg-background',
    danger: 'bg-danger text-white hover:opacity-90',
  }
  const sizes = {
    sm: 'h-[32px] text-sm px-[12px]',
    md: 'h-[40px] px-[16px]',
  }
  return (
    <button
      type={type}
      onClick={onClick}
      className={`rounded-lg font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${sizes[size]}`}
      {...rest}
    >
      {children}
    </button>
  )
}

export default Button
