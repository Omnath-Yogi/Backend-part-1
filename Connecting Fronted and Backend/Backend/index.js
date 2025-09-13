// const express = require('express')
import express from 'express'

const app = express()

// this is bad practice to save server cost
app.use(express.static('dist'));



const jokes = [
  {
    id: 1,
    title: "Skeleton Fight",
    content: "Why don’t skeletons ever fight each other? They don’t have the guts."
  },
  {
    id: 2,
    title: "Computer Doctor",
    content: "Why did the computer go to the doctor? Because it caught a byte!"
  },
  {
    id: 3,
    title: "Long Nose",
    content: "Why can’t your nose be 12 inches long? Because then it would be a foot."
  },
  {
    id: 4,
    title: "Egg Joke",
    content: "Why don’t eggs tell jokes? They’d crack each other up."
  },
  {
    id: 5,
    title: "Sad Math Book",
    content: "Why did the math book look so sad? Because it had too many problems."
  }
];

// app.get('/',(req,res)=>{
//     res.send('Server is Ready');
// })

app.get("/api/jokes",(req,res)=>{
res.send(jokes)
})

const port = process.env.PORT||3000;

app.listen(port,()=>{
    console.log(`serve at http://host:${port}`);

});