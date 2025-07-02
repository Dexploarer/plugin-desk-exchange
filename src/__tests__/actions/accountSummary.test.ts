import { describe, it, expect, beforeEach, mock } from "../test-utils";
import accountSummary from "../../actions/accountSummary";
import { createMockRuntime, createMockMemory, createMockState } from "../test-utils";
import type { IAgentRuntime, Memory, State, HandlerCallback } from "@elizaos/core";

describe("accountSummary Action", () => {
    let mockRuntime: IAgentRuntime;
    let mockMemory: Memory;
    let mockState: State;
    let mockCallback: HandlerCallback;

    beforeEach(() => {
        mockRuntime = createMockRuntime();
        mockMemory = createMockMemory("Check my account summary");
        mockState = createMockState();
        mockCallback = mock(() => {});

        // Setup default mocks
        (mockRuntime.getSetting as any).mockImplementation = (key: string) => {
            if (key === "DESK_EXCHANGE_PRIVATE_KEY") return "test-private-key";
            if (key === "DESK_EXCHANGE_NETWORK") return "testnet";
            return null;
        };
    });

    describe("validation", () => {
        it("should validate when private key and network are set", async () => {
            const isValid = await accountSummary.validate(mockRuntime);
            expect(isValid).toBe(true);
        });

        it("should not validate when private key is missing", async () => {
            (mockRuntime.getSetting as any).mockImplementation = (key: string) => {
                if (key === "DESK_EXCHANGE_PRIVATE_KEY") return null;
                if (key === "DESK_EXCHANGE_NETWORK") return "testnet";
                return null;
            };

            const isValid = await accountSummary.validate(mockRuntime);
            expect(isValid).toBe(false);
        });
    });

    describe("action properties", () => {
        it("should have correct name and similes", () => {
            expect(accountSummary.name).toBe("GET_PERP_ACCOUNT_SUMMARY");
            expect(accountSummary.similes).toEqual([
                "CHECK_ACCOUNT",
                "CHECK_PERP_ACCOUNT",
                "ACCOUNT_SUMMARY",
                "PERP_ACCOUNT_SUMMARY",
            ]);
        });

        it("should have correct description", () => {
            expect(accountSummary.description).toBe("Get a summary of your DESK Exchange account");
        });

        it("should have examples with correct format", () => {
            expect(accountSummary.examples).toBeDefined();
            expect(Array.isArray(accountSummary.examples)).toBe(true);
            expect(accountSummary.examples.length).toBeGreaterThan(0);
            
            // Check example structure
            const firstExample = accountSummary.examples[0];
            expect(Array.isArray(firstExample)).toBe(true);
            expect(firstExample[0]).toHaveProperty("name");
            expect(firstExample[0]).toHaveProperty("content");
        });
    });
});