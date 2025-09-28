import {prisma} from '../script.ts'
import type {Request,Response,Router} from 'express'
import express from 'express'
const router:Router = express.Router()


router.post('/category',async(req:Request,res:Response)=>{
    const {
    name,
    } = req.body
    if(!name){
        return res.status(400).json({error:'Name is required'})
    }

    try{
        const category = await prisma.category.create({
            data:{
                name
            }
        })
        res.status(201).json(category)
    }catch(error){
        console.error(error)
        return res.status(500).json({error:'Internal server error'})
    }
})


router.get('/category',async(req:Request,res:Response)=>{
    try {
        const categories = await prisma.category.findMany({
            include:{todos:true}
        })
        return res.status(200).json(categories)
    } catch (error) {
        console.error(error)
        return res.status(500).json({error:'Internal server error'}) 
    }})





router.post('/todo',async(req:Request,res:Response)=>{
    const {
    title,
    completed,}= req.body
    if(!title){
        return res.status(400).json({error:'Title is required'})
    }

    try {
        await prisma.todo.create({
            data:{
                title,
                completed:completed || false
            }
        })
        return res.status(201).json({message:'Todo created successfully'})
    } catch (error) {
        console.error(error)
        return res.status(500).json({error:'Internal server error'})
    }
})

router.get('/todos',async(req:Request,res:Response)=>{
    try {
        const todos = await prisma.todo.findMany()
        return res.status(200).json(todos)
    } catch (error) {
        console.error(error)
        return res.status(500).json({error:'Internal server error'})
    }
})

router.get('/todo/:id',async(req:Request,res:Response)=>{
    const {id} = req.params
    try {
        const todo = await prisma.todo.findUnique({
            where:{id:String(id)}
        })
        if(!todo){
            return res.status(404).json({error:'Todo not found'})
        }
        return res.status(200).json(todo)
    } catch (error) {
        console.error(error)
        return res.status(500).json({error:'Internal server error'})
    }
})


router.get('/search',async(req:Request,res:Response)=>{
    const{q,value} = req.query
    if(!q || !value){
        return res.status(400).json({error:'Query and value are required'})
    }

    try {
        const searchValue = await prisma.todo.findMany({
            where:{
                [String(q)]:{contains:String(value),mode:'insensitive'}
            }
        })

        return res.status(200).json(searchValue)
    } catch (error) {
        console.error(error)
        return res.status(500).json({error:'Internal server error'})
    }
})


router.put('/category/:name/:id',async(req:Request,res:Response)=>{
    const {name,id} = req.params
    
    try {
        const category = await prisma.category.update({
                where:{name:String(name)},
                data:{
                    todos:{
                        connect:{
                            id:String(id),//Only takes unique fields
                        } 
                    }
                }
        })

        const todo = await prisma.todo.update({
            where:{id:String(id)},
            data:{
                completed:true
            }
        })
        return res.status(200).json(category)
        
    } catch (error) {
        console.error(error)
        return res.status(500).json({error:'Internal server error'}) 
    }
})

router.delete('/todo/:id',async(req:Request,res:Response)=>{
    const {id} = req.params
    try {
        await prisma.todo.delete({
            where:{id:String(id)}
        })
        return res.status(200).json({message:'Todo deleted successfully'})
    } catch (error) {
        console.error(error)
        return res.status(500).json({error:'Internal server error'})
    }
})




export default router