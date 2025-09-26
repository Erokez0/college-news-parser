import { expect, test } from "vitest";
import { Utils } from "./utils";
import { InputParams } from "../types";

test(`built urls are correct without any query parameters`, () => {
    const input = {
        category: "business",
    }
    expect(Utils.buildUrl(input as unknown as InputParams))
        .toBe("http://localhost:8000/news/business")
})