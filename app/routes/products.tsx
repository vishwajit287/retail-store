import { json } from "@remix-run/node";
import { useLoaderData } from "@remix-run/react";
import { authenticate } from "../shopify.server";
import type { LoaderFunctionArgs } from "@remix-run/node";

export const loader = async ({ request }: LoaderFunctionArgs) => {
  const { admin } = await authenticate.admin(request);

  const response = await admin.graphql(`
    {
      products(first: 5) {
        edges {
          node {
            id
            title
          }
        }
      }
    }
  `);

  const data = await response.json();
  return json(data);
};

export default function Products() {
  const data = useLoaderData();

  return (
    <div>
      <h2>🛍 Products</h2>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </div>
  );
}