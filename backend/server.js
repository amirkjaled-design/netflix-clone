import express from 'express'
import path from 'path'
import { ENV_VARS } from './config/envVars.js'
import authRoute from './routes/authRoute.js'
import movieRoute from './routes/movieRoute.js'
import tvRoute from './routes/tvRoute.js'
import searchRoute from './routes/searchRoute.js'
import { connectDB } from './config/db.js'
import { protectRoute } from './middleware/protectroute.js'
import cookieParser from 'cookie-parser'

const app = express()

const PORT = ENV_VARS.PORT
const __dirname = path.resolve()

app.use(express.json())
app.use(cookieParser())

app.use("/api/v1/auth", authRoute)
app.use("/api/v1/movie",protectRoute, movieRoute)
app.use("/api/v1/tv", protectRoute, tvRoute)
app.use("/api/v1/search", protectRoute, searchRoute)

if (ENV_VARS.NODE_ENV === "production") {
	app.use(express.static(path.join(__dirname, "/frontend/dist")))

	app.get("/{*any}", (req, res) => {
		res.sendFile(path.resolve(__dirname, "frontend", "dist", "index.html"))
	})
}

app.listen(PORT, () => {
    console.log("Server started at htttp://localhost:" + PORT)
    connectDB()
})