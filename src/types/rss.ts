interface Rss {
    rss: {
        channel: {
            title: string;
            link: string;
            description: string;
            image: string;
            item: RssItem[];
        }
    }
};

type Enclosure = {
    url: string;
    type: string;
};

interface RssItem {
    title: string;
    link: string;
    guid: string;
    pdalink: string;
    enclosure?: Enclosure;
    author: string;
    category: string;
    pubDate: string;
};

export type { RssItem, Rss, Enclosure };
