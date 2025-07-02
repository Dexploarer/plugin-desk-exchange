import { describe, it, expect, beforeEach } from "../test-utils";
import {
    generateNonce,
    getSubaccount,
    getEndpoint,
    formatNumber,
} from "../../services/utils";
import { createMockRuntime } from "../test-utils";
import type { IAgentRuntime } from "@elizaos/core";

describe("utils Service", () => {
    let mockRuntime: IAgentRuntime;

    beforeEach(() => {
        mockRuntime = createMockRuntime();
    });

    describe("generateNonce", () => {
        it("should generate a valid timestamp-based nonce", () => {
            const nonce1 = generateNonce();
            const nonce2 = generateNonce();

            expect(nonce1).toBeTruthy();
            expect(nonce2).toBeTruthy();
            expect(nonce1).not.toBe(nonce2); // Should be different due to timestamp
            expect(typeof nonce1).toBe("string");
            expect(nonce1.length).toBeGreaterThan(10); // Timestamp in ms is > 10 digits
        });

        it("should generate increasing nonces", async () => {
            const nonce1 = generateNonce();
            // Small delay to ensure different timestamp
            await new Promise((resolve) => setTimeout(resolve, 2));
            const nonce2 = generateNonce();

            expect(parseInt(nonce2)).toBeGreaterThan(parseInt(nonce1));
        });
    });

    describe("getSubaccount", () => {
        it("should format subaccount correctly", () => {
            const result = getSubaccount("0x1234567890abcdef", 0);
            expect(result).toBe("0x1234567890abcdef:0");
        });

        it("should handle different subaccount numbers", () => {
            const result1 = getSubaccount("0xtest", 1);
            const result2 = getSubaccount("0xtest", 999);

            expect(result1).toBe("0xtest:1");
            expect(result2).toBe("0xtest:999");
        });

        it("should handle lowercase addresses", () => {
            const result = getSubaccount("0xabcdef", 0);
            expect(result).toBe("0xabcdef:0");
        });
    });

    describe("getEndpoint", () => {
        it("should return mainnet endpoint when network is mainnet", () => {
            (mockRuntime.getSetting as any).mockImplementation = () => "mainnet";
            const endpoint = getEndpoint(mockRuntime);
            expect(endpoint).toBe("https://api.deskx.trade");
        });

        it("should return testnet endpoint when network is testnet", () => {
            (mockRuntime.getSetting as any).mockImplementation = () => "testnet";
            const endpoint = getEndpoint(mockRuntime);
            expect(endpoint).toBe("https://api.testnet.deskx.trade");
        });

        it("should default to testnet when network is not specified", () => {
            (mockRuntime.getSetting as any).mockImplementation = () => null;
            const endpoint = getEndpoint(mockRuntime);
            expect(endpoint).toBe("https://api.testnet.deskx.trade");
        });

        it("should default to testnet for unknown network values", () => {
            (mockRuntime.getSetting as any).mockImplementation = () => "unknown";
            const endpoint = getEndpoint(mockRuntime);
            expect(endpoint).toBe("https://api.testnet.deskx.trade");
        });
    });

    describe("formatNumber", () => {
        it("should format whole numbers correctly", () => {
            expect(formatNumber(1000)).toBe("1,000");
            expect(formatNumber(1000000)).toBe("1,000,000");
            expect(formatNumber(0)).toBe("0");
        });

        it("should format decimal numbers correctly", () => {
            expect(formatNumber(1234.56)).toBe("1,234.56");
            expect(formatNumber(0.123456)).toBe("0.123456");
            expect(formatNumber(1000.00001)).toBe("1,000.00001");
        });

        it("should handle negative numbers", () => {
            expect(formatNumber(-1000)).toBe("-1,000");
            expect(formatNumber(-1234.56)).toBe("-1,234.56");
        });

        it("should handle very large numbers", () => {
            expect(formatNumber(1e9)).toBe("1,000,000,000");
            expect(formatNumber(1e12)).toBe("1,000,000,000,000");
        });

        it("should handle very small decimal numbers", () => {
            expect(formatNumber(0.00000001)).toBe("0.00000001");
            expect(formatNumber(0.123456789012345)).toBe("0.123456789012345");
        });
    });

    // Note: generateJwt tests require mocking axios/ethers which is challenging in Bun
    // Focusing on pure functions that don't require external dependencies
});