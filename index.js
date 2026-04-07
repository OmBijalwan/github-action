import express from 'express'

const app = express()
const PORT = process.env.PORT ?? 8085

app.get('/',(req,res) =>{
    return res.json({ msg: 'Hello from the server'})
})

app.listen(PORT , () =>{
    console.log(`Server is upand running on PORT ${PORT}`)
})