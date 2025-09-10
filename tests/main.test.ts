import { Request } from "doobots";
import { main } from "../src/main";

describe("Main Test", () => {
    it("should process with data and files", async () => {
        const request = new Request(
            { nome: "Matheus" },
            [{ fileName: "a.txt", base64: "SGVsbG8gV29ybGQh" }],
        );

        const response = await main(request);

        expect(request.get("nome")).toBe("Matheus");
        expect(response.get("fileContent")).toBe("Hello World!");
    });
});
