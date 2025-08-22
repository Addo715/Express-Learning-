import express from 'express'
import { getDelete } from '../Controllers/postControllers'
const router = express.Router()

let posts =[
    {id:1, title: "Post one"},
    {id:2, title: "Post two"},
    {id:3, title: "Post three"}
]


// To get all post 
router.get('/',(req,res)=>{
    res.json(posts)
})

//single post
router.get('/:id',(req,res)=>{
    console.log(req.params)
     res.json(posts)

})

//create new post
router.get('/',(req,res) =>{
    console.log(req.body)
    res.status(201)
})


//new post
router.post('/',(req,res)=>{
    id:po
})

// update post 
router.put('/:id',(req,res)=>{
    const id = parseInt(req.params.id)
    const post = posts.find((post) => post.id === id )

    if(!post){
        return res
        .status(404)
        .json({msg: `A post with the id of ${id} was not found`})
    }
    post.title = req.body.title;
    res.status(200).json(posts)
})

//delete post
router.delete('/:id', getDelete)

export default router