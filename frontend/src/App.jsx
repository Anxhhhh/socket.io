import React from 'react'
import { useState, useEffect } from 'react'
import { io } from 'socket.io-client'


const socket = io.connect('http://localhost:3000')

const App = () => {



  const [message, setMessage] = useState('')


  const sendMessage = (e) => {
    e.preventDefault()
  }

  return (
    <>

      <form action="" onSubmit={sendMessage}>
        <input type="text" placeholder='send a message' value={message} onChange={(e) => {
          e.target.value
        }} />
        <button type='submit'>Send</button>
      </form>

    </>
  )
}

export default App