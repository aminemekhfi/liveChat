var app = require('express')();
var http = require('http').Server(app);
var io = require('socket.io')(http);

var express = require('express');

app.get("/", function(req, res){
    res.sendFile(__dirname+'/index.html');
})

io.on('connection', function(socket){
    console.log('un utilisateur est connecté');
    socket.on('disconnect', function(socket){
        console.log("un utilisateur est déconnecté");
    })
    socket.on('chat message', function(msg){
        console.log("message recu : "+ msg);
        io.emit('chat message',msg);
    })
})

http.listen(3000, function(){
    console.log("serveur marche sur port 3000")
}) 