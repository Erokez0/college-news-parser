import express, { Request, Response } from "express";
import { NewsService } from "./services/news.service";
import dotenv from "dotenv";
import { Utils } from "./utils/utils";
import handlebars from "express-handlebars";
import { Categories, CategoriesEngToRu } from "./consts";
import path from "path";
import { NewsHandlers } from "./handlers";

async function cli() {
    console.log("--WELCOME TO NEWS-PARSER CLI--");
    while (true) {
        const params = await Utils.getCliInputParams();
        const newsService = new NewsService();
        console.log(await newsService.getNews(params));
        console.log();
    }
}

async function server() {
    const { PORT } = process.env;
    if (!PORT) {
        throw new Error('no enviromental variable "PORT" provided')
    }
    const server = express();
    const newsService = new NewsService();
    const newsHandlers = new NewsHandlers(newsService);

    server.engine('hbs', handlebars.engine({
        defaultLayout: "global",
        partialsDir: path.join(process.cwd() + "src", "views", "partials"),
        extname: ".hbs",
    }));
    server.set("views", path.join(process.cwd(), "src", "views"))
    server.set("view engine", "hbs");
    server.get("/news/:category", (req, res) => newsHandlers.findByCategory(req,res));
    server.use((req, res) => newsHandlers.notFound(req, res));

    server.listen(`${PORT}`, () => {
        console.log(`listening on ${PORT}`);
    });
}

async function main() {
    dotenv.config({ quiet: true});
    switch (process.env.MODE) {
        case "server":
            await server();
            break;
        case "cli":
            await cli();
            break;
        default:
            console.warn(`enviromental variable MODE does not match "cli" nor "server, set "server" by default`);
            server();
            break;
    }
}

main()