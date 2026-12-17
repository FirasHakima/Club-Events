import React from 'react'

function Input({label, type, name, placeholder, value, onChange, error, disabled = false, icon , ...rest}) {
  
  const borderStyle = error 
  ? 'border-danger focus:ring-danger'
  : 'border-border focus:border-primary'

  const paddingStyle = icon ? 'pl-10 pr-3' : 'px-3'
  return (
    <div className='flex flex-col gap-1'>   
        <label htmlFor={name} className={`text-sm font-medium ${disabled ? 'text-muted' : 'text-foreground'}`}>{label}</label>
        <div className='relative'>
        {icon &&  <span className='absolute left-3 top-3 text-muted'> {icon}  </span>}
        <input
        id={name}
        type= {type}
        name={name}
        placeholder={placeholder}
        value = {value}
        onChange={onChange}
        disabled= {disabled}
        {...rest}
        className={`w-full rounded-lg border bg-white py-2 focus:outline-none focus:ring-1 disabled:bg-background disabled:text-muted ${borderStyle} ${paddingStyle}`}
        >
        </input>
        </div>
      {error && <p className="text-sm text-danger ">   {error}   </p>}
    </div>
  )
}

export default Input
