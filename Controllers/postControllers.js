const getPosts = (res,req,next) =>{
    const limit = parseInt(req.query.limit)

    if(!isNaN(limit) && limit > 0){
        return res.status(200).json(posts.slice(0,limit))
    }
    res.status(200).json(posts)
}
    //delete
    export const getDelete = (req,res)=>{
    const id = parseInt(req.params.id)
    const post = posts.find((post) => post.id === id )

    if(!post){
        return res
        .status(404)
        .json({msg: `A post with the id of ${id} was not found`})
    }
   posts = posts.filter((post)=> post.id !==id)
    res.status(200).json(posts)
}
