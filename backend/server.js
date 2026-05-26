const express = require('express');
const app = express();
const port = 3000

const {createServer} = require('http')
const {Server} = require('socket.io')

const expServer = createServer(app)
const io = new Server(expServer)

io.on('connection',(socket)=>{
  socket.on('chat',(msg)=>{
    console.log('reciev', msg)
   io.emit('chat',msg)
  })
})

expServer.listen(port,()=>{
    console.log('server is listening in port', port)
})