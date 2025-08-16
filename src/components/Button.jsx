import React from 'react'

function Button({label, onclick}) {
  return (
    <button onClick={onclick} className='btn'>{label}
    </button>
  )
}

export default Button