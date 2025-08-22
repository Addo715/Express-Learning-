// const express = require('express')
import express from 'express'
import path from 'path'
import posts from './Routes/post.js'
import {fileURLToPath} from 'url'
import logger from './middleware/logger.js'
const app = express();
const port = process.env.PORT || 8000


// get the directory name
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// const path = require('path')

//body parse middleware
app.use(express.json());
app.use(express.urlencoded({extended: false}))
// routes 
app.use('/api/posts',posts)

//setup static folder
app.use(express.static(path.join(__dirname,'public')))

//logger middle
app.use(logger)

app.listen(port,()=>{
    console.log(`server is running on port 8000`)
})