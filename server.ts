import express, { NextFunction, Request, Response } from "express"
import dotenv from "dotenv"
import { twitRouter } from "./src/twit/twit.controller"

dotenv.config()

const app = express()

async function main() {
    app.use(express.json())

    app.use('/api/twits', twitRouter)

    app.all('/api/twits', (req, res) => {
        res.status(404).json({ message: "Not Found" })
    })

    app.get('/error', (req, res) => {
        throw new Error("Test error")
    })

    app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
        console.error(err)
        res.status(500).json({ message: "Internal Server Error" })
    })

    app.listen(process.env.PORT || 4200, () => {
        console.log("Server is running on port 4200");
    })
}

main()