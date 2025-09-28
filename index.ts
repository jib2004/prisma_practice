import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
const app = express()
import todoRouter from './routes/todos.ts'
import {connectMongodb} from './middleware/connectMogodb.ts'
app.use(express.json())

dotenv.config()

connectMongodb(process.env.MONGODB_URL!)

app.get('/',(req,res)=>{
    res.send('Hello World')
})
app.use(cors({
    origin:'*',
}))

app.use('/api',todoRouter)


app.listen(5000, () => {
    console.log('Server is running on http://localhost:5000')
})

 