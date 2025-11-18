import { Router } from 'express'
import { displayHome } from '../controllers/displayHome.js'
import { getUsers } from '../controllers/getUsers.js'
import { getUserById } from '../controllers/getUserById.js'
import { createUser } from '../controllers/createUser.js'
import { updateUser } from '../controllers/updateUser.js'
import { deleteUser } from '../controllers/deleteUser.js'

const router = Router()

router.get('/', displayHome)
router.get('/users', getUsers)
router.get('/users/:id', getUserById)
router.post('/users', createUser)
router.put('/users/:id', updateUser)
router.delete('/users/:id', deleteUser)

export default router
