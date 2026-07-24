import { describe, it, expect } from "@jest/globals";
import { calculate } from "./util.js";
import request from "supertest";
import app from "./app.js";

describe("App", () => {
    it("should return corrent discount amount", () => {
        const disCount = calculate(100, 10);
        expect(disCount).toBe(10);
    });
    it("should return 200 status code", async () => {
        const response = await request(app).get("/").send();
        expect(response.statusCode).toBe(200);
    });
});
