import express, { NextFunction, Request, Response } from "express"
import { PORT } from "./config/config"
import chalk from "chalk"
import { connectDB, syncDatabase } from "./DB/sequelize.connection"
import { IError } from "./utls/error.res"



const app = express()

app.use(express.json())

connectDB();
syncDatabase();











app.use((err: IError, req: Request, res: Response, next: NextFunction) => {
    res.status(err.statusCode || 500).json({
        msg: err.message,
        status: err.statusCode,
        details: err.details
    })
})


app.listen(PORT, () => {
    console.log(chalk.green(`server is running on port ${PORT}`))
})