import { authenticate } from "../shopify.server";
import type { LoaderFunctionArgs } from "@remix-run/node";

export const action = async ({ request }: LoaderFunctionArgs) => {
  const { topic, shop, payload } =
    await authenticate.webhook(request);

  console.log("✅ Webhook received");
  console.log("Topic:", topic);
  console.log("Shop:", shop);

  console.log(payload);

  return new Response("OK");
};