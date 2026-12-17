import Stripe from "stripe";

export const stripe = new Stripe(process.env.STRIPE_API_KEY || "sk_test_placeholder", {
  apiVersion: "2025-04-30.basil" as any,
  appInfo: {
    name: "Smart LMS",
    version: "0.1.0",
  },
});
