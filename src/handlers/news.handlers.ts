import { Request, Response } from "express";
import { Categories, CategoriesEngToRu } from "../consts";
import { NewsService } from "../services/news.service";
import { Utils } from "../utils/utils";

export class NewsHandlers {
    private readonly newsService: NewsService;

    constructor(newsService: NewsService) {
        this.newsService = newsService;
    }

    async findByCategory(request: Request, response: Response): Promise<void> {
        const category = request.params["category"] as Categories;
        if (!Utils.isValidCategory(category)) {
            response.json({
                message: `${category} is not a valid category`,
                categories: [...CategoriesEngToRu.keys()]
            })
        }
        const offset = request.query["offset"] ? +request.query["offset"] : undefined;
        const limit = request.query["limit"] ? +request.query["limit"] : undefined;

        const params = { category, offset, limit };
        const news = await this.newsService.getNews(params);

        response.render("news", { news });
    }

    async notFound(_: Request, response: Response): Promise<void> {
        response.render("notFound");
    }
}