import { describe, it, expect, beforeEach, mock } from "../test-utils";
import { createMockRuntime, createMockMemory, createMockState } from "../test-utils";
import type { IAgentRuntime, Memory, State, HandlerCallback } from "@elizaos/core";
import { DeskExchangeError } from "../../types";

// We'll test perpTrade without mocking the modules since Bun doesn't support vi.mock
// Instead, we'll use integration-style tests with mock runtime responses

describe("perpTrade Action", () => {
    let mockRuntime: IAgentRuntime;
    let mockMemory: Memory;
    let mockState: State;
    let mockCallback: HandlerCallback;
    let perpTrade: any;

    beforeEach(async () => {
        // Clear module cache to ensure fresh imports
        const modulePath = "../../actions/perpTrade";
        delete require.cache[require.resolve(modulePath)];
        const module = await import(modulePath);
        perpTrade = module.perpTrade;
        
        mockRuntime = createMockRuntime();
        mockMemory = createMockMemory("Long 1 HYPE at 20 USD");
        mockState = createMockState();
        mockCallback = mock(() => {});
    });

    describe("validation", () => {
        it("should validate when private key and network are set", async () => {
            const isValid = await perpTrade.validate(mockRuntime);
            expect(isValid).toBe(true);
        });

        it("should not validate when private key is missing", async () => {
            (mockRuntime.getSetting as any).mockImplementation = (key: string) => {
                if (key === "DESK_EXCHANGE_PRIVATE_KEY") return null;
                if (key === "DESK_EXCHANGE_NETWORK") return "testnet";
                return null;
            };

            const isValid = await perpTrade.validate(mockRuntime);
            expect(isValid).toBe(false);
        });

        it("should not validate when network is missing", async () => {
            (mockRuntime.getSetting as any).mockImplementation = (key: string) => {
                if (key === "DESK_EXCHANGE_PRIVATE_KEY") return "test-private-key";
                if (key === "DESK_EXCHANGE_NETWORK") return null;
                return null;
            };

            const isValid = await perpTrade.validate(mockRuntime);
            expect(isValid).toBe(false);
        });
    });

    describe("action properties", () => {
        it("should have correct name and similes", () => {
            expect(perpTrade.name).toBe("PERP_TRADE");
            expect(perpTrade.similes).toEqual(["PERP_ORDER", "PERP_BUY", "PERP_SELL"]);
        });

        it("should have correct description", () => {
            expect(perpTrade.description).toBe("Place a perpetual contract trade order on DESK Exchange");
        });

        it("should have examples with correct format", () => {
            expect(perpTrade.examples).toBeDefined();
            expect(Array.isArray(perpTrade.examples)).toBe(true);
            expect(perpTrade.examples.length).toBeGreaterThan(0);
            
            // Check example structure
            const firstExample = perpTrade.examples[0];
            expect(Array.isArray(firstExample)).toBe(true);
            expect(firstExample[0]).toHaveProperty("name");
            expect(firstExample[0]).toHaveProperty("content");
        });
    });

    // Note: Handler tests would require mocking axios which is challenging in Bun
    // We'll focus on testing the validation and structure for now
});