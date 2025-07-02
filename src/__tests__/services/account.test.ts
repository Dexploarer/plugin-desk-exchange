import { describe, it, expect } from "../test-utils";

describe("account Service", () => {
    describe("service structure", () => {
        it("should export getSubaccountSummary function", async () => {
            const accountModule = await import("../../services/account");
            expect(typeof accountModule.getSubaccountSummary).toBe("function");
        });

        it("should have correct function signature", async () => {
            const accountModule = await import("../../services/account");
            expect(accountModule.getSubaccountSummary.length).toBe(3); // expects 3 parameters
        });
    });

    // Note: Actual getSubaccountSummary tests require mocking axios
    // which is challenging in Bun test environment
});