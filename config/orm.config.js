
import {DataSource} from "typeorm"


const config = {
    type: "better-sqlite3",
    database: "./config/tasks.db",
    synchronize: true,
    logging: false,
    entities: [],
    migrations: [],
    subscriber: [],
    
    }
export default config;
export const AppDataSource = new DataSource(config);