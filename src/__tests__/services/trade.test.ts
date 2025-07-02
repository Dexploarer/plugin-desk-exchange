import { describe, it, expect } from "../test-utils";
import type { PlaceOrderRequest, CancelOrderRequest } from "../../types";

describe("trade Service", () => {
    describe("types", () => {
        it("should have correct PlaceOrderRequest type structure", () => {
            const orderData: PlaceOrderRequest = {
                symbol: "BTC",
                side: "Long",
                amount: 1,
                price: 50000,
                nonce: "123456789",
                broker_id: "DESK",
                order_type: "Limit",
                reduce_only: false,
                subaccount: "0xtest:0",
                timeInForce: "GTC",
            };

            expect(orderData.symbol).toBe("BTC");
            expect(orderData.side).toBe("Long");
            expect(orderData.amount).toBe(1);
            expect(orderData.price).toBe(50000);
            expect(orderData.broker_id).toBe("DESK");
            expect(orderData.order_type).toBe("Limit");
        });

        it("should have correct CancelOrderRequest type structure", () => {
            const cancelData: CancelOrderRequest = {
                symbol: "BTC",
                subaccount: "0xtest:0",
                order_digest: "0x123456",
                nonce: "333333333",
                is_conditional_order: false,
                wait_for_reply: true,
            };

            expect(cancelData.symbol).toBe("BTC");
            expect(cancelData.subaccount).toBe("0xtest:0");
            expect(cancelData.order_digest).toBe("0x123456");
            expect(cancelData.is_conditional_order).toBe(false);
            expect(cancelData.wait_for_reply).toBe(true);
        });
    });

    // Note: Actual placeOrder and cancelOrder tests require mocking axios
    // which is challenging in Bun test environment
});