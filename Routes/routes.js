import { addUser, deleteUser, getUser, Home, updateUser } from "../Controller/controller.js";
import express from 'express'

const routes=express.Router()

routes.get('/',Home)
routes.post('/add',addUser)
routes.get('/get',getUser)
routes.put('/update/:id', updateUser)
routes.delete('/delete/:id', deleteUser);


export default routes;