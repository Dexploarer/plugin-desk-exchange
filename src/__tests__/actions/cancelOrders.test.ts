import { describe, it, expect, beforeEach, mock } from "../test-utils";
import cancelOrders from "../../actions/cancelOrders";
import { createMockRuntime, createMockMemory, createMockState } from "../test-utils";
import type { IAgentRuntime, Memory, State, HandlerCallback } from "@elizaos/core";

describe("cancelOrders Action", () => {
    let mockRuntime: IAgentRuntime;
    let mockMemory: Memory;
    let mockState: State;
    let mockCallback: HandlerCallback;

    beforeEach(() => {
        mockRuntime = createMockRuntime();
        mockMemory = createMockMemory("Cancel all my orders");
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
            const isValid = await cancelOrders.validate(mockRuntime);
            expect(isValid).toBe(true);
        });

        it("should not validate when private key is missing", async () => {
            (mockRuntime.getSetting as any).mockImplementation = (key: string) => {
                if (key === "DESK_EXCHANGE_PRIVATE_KEY") return null;
                if (key === "DESK_EXCHANGE_NETWORK") return "testnet";
                return null;
            };

            const isValid = await cancelOrders.validate(mockRuntime);
            expect(isValid).toBe(false);
        });
    });

    describe("action properties", () => {
        it("should have correct name and similes", () => {
            expect(cancelOrders.name).toBe("CANCEL_ORDERS");
            expect(cancelOrders.similes).toEqual([
                "CANCEL_ALL_ORDERS",
                "CANCEL",
                "CANCEL_ALL",
            ]);
        });

        it("should have correct description", () => {
            expect(cancelOrders.description).toBe("Cancel all open orders on DESK Exchange");
        });

        it("should have examples with correct format", () => {
            expect(cancelOrders.examples).toBeDefined();
            expect(Array.isArray(cancelOrders.examples)).toBe(true);
            expect(cancelOrders.examples.length).toBeGreaterThan(0);
            
            // Check example structure
            const firstExample = cancelOrders.examples[0];
            expect(Array.isArray(firstExample)).toBe(true);
            expect(firstExample[0]).toHaveProperty("name");
            expect(firstExample[0]).toHaveProperty("content");
        });
    });
});