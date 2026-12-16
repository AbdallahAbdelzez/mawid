import chalk from "chalk";
import { Sequelize } from "sequelize";


export const sequelize = new Sequelize('mawid', 'root', '', {
    host: 'localhost',
    dialect: "mysql"
});
export const connectDB = async () => {
    try {
        await sequelize.authenticate();
        console.log(chalk.green('database connection successfully.'));
    } catch (error) {
        console.error('database connection faild', error);
    }
}

export const syncDatabase = async () => {
    try {
        await sequelize.sync({ alter: true });

        console.log(chalk.green("DB sync success"))
    } catch (error) {
        console.log(chalk.red("DB sync failed"), error)
    }
}