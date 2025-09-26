import { XMLParser, XMLValidator } from "fast-xml-parser";
import { InputParams, NewsItem, Rss } from "../types"
import { Utils } from "../utils/utils";
import { Categories, NEWS_RUBRICS_ENDPOINT, NEWS_URL } from "../consts";

const XML_PARSER_OPTIONS = {
    ignoreAttributes: false,
    attributeNamePrefix: "",
};

export class NewsService {
    private xmlParser: XMLParser;

    constructor() {
        this.xmlParser = new XMLParser(XML_PARSER_OPTIONS);
    }

    async fetchNews(wantedCategory: Categories): Promise<Rss> {
        const response = await fetch(NEWS_URL + NEWS_RUBRICS_ENDPOINT + wantedCategory);

        if (!response.ok) {
            throw new Error(response.statusText);
        }
        const textXml = await response.text()
        if (!XMLValidator.validate(textXml)) {
            throw new Error(`could not validate XML`)
        }
        const xml = this.xmlParser.parse(textXml);
        return xml;
    }

    parseRssNews(rss: Rss): NewsItem[] {
        return rss.rss.channel.item.reduce((acc, item) => {
            try {
                const category = Utils.getCategory(item.category);
                const pubDate = Utils.stringToDate(item.pubDate).toLocaleString("ru")
                const imageLink = item.enclosure?.type.startsWith("image")
                    ? item.enclosure.url
                    : undefined;

                acc.push({
                    title: item.title,
                    link: item.link,
                    category,
                    pubDate,
                    imageLink,
                });
            } catch (e) {
                console.error(`could not parse RssNews:\n ${e}`);
            }

            return acc;
        }, [] as NewsItem[])
    }


    async getNews({ category, offset, limit }: InputParams): Promise<NewsItem[]> {
        try {
            const rss = await this.fetchNews(category)
            const news = this.parseRssNews(rss);
            
            let end: number | undefined
            if (limit && offset) {
                end = limit + offset
            } else if (limit && !offset) {
                end = limit
            }

            return news.slice(offset, end);
        } catch (e) {
            console.error(e);

            return [];
        }
    }
}