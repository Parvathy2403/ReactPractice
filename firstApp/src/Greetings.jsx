import React from 'react'

export default function Greetings(props) {
  return (
    <div>
      <p>Hello, my name is {props.fn}. My age is {props.age} </p>
    </div>
  )
}
