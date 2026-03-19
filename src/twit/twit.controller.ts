import { Request, Response, Router } from "express";
import { TwitService } from "./twit.service";
import { authMiddleware } from "../auth.middleware";

const router = Router()

const twitService = new TwitService()

router.post('/', authMiddleware, (req: Request, res: Response) => {
    if(!req.body?.text?.length) {
        return res.status(400).json({ message: "Text is required" })
    }

    const twit = twitService.createTwit(req.body)
        res.status(201).json(twit)
})

export const twitRouter = router
