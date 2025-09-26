const CategoriesEngToRu = new Map<string, string>([
    [ "business", "Бизнес" ],
    [ "economics", "Экономика" ],
    [ "finance","Финансы" ],
    [ "opinion" ,"Мнения" ],
    [ "politics", "Политика" ],
    [ "technology", "Технологии" ],
    [ "realty", "Недвижимость" ],
    [ "auto", "Авто" ],
    [ "management","Менеджент" ],
    [ "lifestyle", "Стиль жизни" ],
    [ "investments", "Инвестиции" ],
    [ "society", "Общество" ],
    [ "career", "Карьера"],
]);

const CategoriesRuToEng = new Map<string, string>(
    Array.from(CategoriesEngToRu, a => a.reverse() as [string,string])
);

enum Categories {
    BUSINESS = "business",
    ECONOMICS = "economics",
    FINANCE = "finance",
    OPINION = "opinion",
    POLITICS = "politics",
    TECHNOLOGY = "technology",
    REALTY = "realty",
    AUTO = "auto",
    MANAGEMENT = "management",
    LIFESTYLE = "lifestyle",
    INVESTMENTS = "investments",
    SOCIETY = "society",
    CAREER = "career",
} 
export { CategoriesEngToRu, CategoriesRuToEng, Categories }
