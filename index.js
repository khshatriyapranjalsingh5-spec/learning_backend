require('dotenv').config()
const express = require('express')
const app = express()
const port = 4000

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/hi', (req,res ) =>{
    res.send('Pranjal singh')
})

app.get('/study', (req,res ) =>{
    res.send('<h1>Btech</h1>')
})

app.get('/cllg', (req,res ) =>{
    res.send('<h1>Lloyd</h2>')
})

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`)
})
