const express = require('express');
const http = require('http');
const socktio = require('socket.io');

const app = express();
const server = http.createServer(app)
const io = socktio(server);
const connectDB = require('./config/db');
app.use(express.json());

io.on('connection', (socket) => {
  socket.on("join_room", (data)=>{
    socket.join(data.roomId)
    console.log("joined a room", data.roomId);
  })

  socket.on("msg_send", (data) => {
    console.log(data);
    io.to(data.roomId).emit("msg_rcvd", data);
  });

})

app.set("view engine", "ejs");

app.use('/', express.static('public'));

app.get("/chat/:roomId", (req, res)=>{
  res.render("index", {
    name : "saurav",
    roomId: req.params.roomId
  });
})

server.listen(3000, async () => {
  console.log(`Server is running at http://localhost:3000`);
  await connectDB();
});