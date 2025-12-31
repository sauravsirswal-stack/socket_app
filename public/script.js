var socket = io()

let btn = document.getElementById("btn")
let newmsg = document.getElementById("newmsg")
let listmsg = document.getElementById("listmsg")

btn.onclick = () => {
    socket.emit("msg_send", {msg : newmsg.value})
}

socket.on("msg_rcvd", (data) => {
    let  limg = document.createElement("li")
    limg.innerText = data.msg
    listmsg.appendChild(limg)
})