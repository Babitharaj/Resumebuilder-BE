// json server

const jsonServer = require('json-server')


//returns an express server  to perform CRUD operation
const server = jsonServer.create()  // return express server


//returns middlewares used by JSON Server
const middlewares = jsonServer.defaults()
//middlewares - json parsing,cors

const route = jsonServer.router('db.json')

server.use(middlewares)

server.use(route)  //only declare/use after middleware use

//port

const PORT = 3000 || process.env.PORT

//server listens port
server.listen(PORT,()=>{
    console.log(`Server is listening to ${PORT}`)
})