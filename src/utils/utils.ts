import { InputParams } from "../types";
import { Categories, CategoriesEngToRu, CategoriesRuToEng } from "../consts";
import readline from "readline/promises";

export const Utils = {
    buildUrl(params: InputParams): string {
        const base_url = new URL("news", `http://localhost:8000`);
        const url = new URL(String(params.category), base_url);
        const queryParams = new URLSearchParams();
        queryParams.set("limit", String(params.limit));

        return url.toString();
    },

    getCategory(categoryString: string): string {
        const category = categoryString.split(" / ")[0];
        if (!CategoriesRuToEng.has(category)) {
            throw new Error(`unknown category "${categoryString}"`);
        }
        return CategoriesRuToEng.get(category);
    },

    isValidCategory(categoryString: string): boolean {
        return CategoriesEngToRu.has(categoryString);
    },
    getEngCategories(): string[] {
        return [...CategoriesEngToRu.keys()];
    },

    stringToDate(dateString: string): Date {
        const date = new Date(dateString);
        if (isNaN(date.getDate())) {
            throw new Error(`invalid date "${dateString}"`);
        }
        return date;
    },

    async getCliInputParams(): Promise<InputParams> {
        const rl = readline.createInterface({
            input: process.stdin,
            output: process.stdout,
        })
        let category
        while (!category) {
            const categoryInput = (await rl.question('Category: ')).toLowerCase();
            if (!this.isValidCategory(categoryInput)) {
                console.warn(`"${category}" is not a valid category\n`);
                console.log(`here are valid categories:\n- ${this.getEngCategories().join(", \n- ")}`);
                continue;
            }
            category = categoryInput as Categories;
        } 
        
        const limitInput = parseInt(await rl.question("limit (optional): "));
        const limit = isFinite(limitInput) ? limitInput : undefined;
    
        const offsetInput = parseInt(await rl.question("offset (optional): "));
        const offset = isFinite(offsetInput) ? offsetInput : undefined;
        return {
            offset,
            limit,
            category
        };
    }
}
