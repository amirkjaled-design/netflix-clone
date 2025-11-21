import express from 'express'
import { authCheck, login, logout, signup } from '../controllers/authController.js'

const router = express.Router()

router.post("/login", login)
router.post("/logout", logout)
router.post("/signup", signup)

router.get("/authcheck", authCheck)

export default router