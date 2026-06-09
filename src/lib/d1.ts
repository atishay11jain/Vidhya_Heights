import { getRequestContext } from '@cloudflare/next-on-pages';

type Env = {
  CLOUDFLARE_ACCOUNT_ID: string;
  CLOUDFLARE_D1_DATABASE_ID: string;
  CLOUDFLARE_API_TOKEN: string;
};

export async function d1Query(
  sql: string,
  params: (string | number | null)[] = [],
) {
  let accountId: string;
  let dbId: string;
  let token: string;

  try {
    const env = getRequestContext().env as unknown as Env;
    accountId = env.CLOUDFLARE_ACCOUNT_ID;
    dbId = env.CLOUDFLARE_D1_DATABASE_ID;
    token = env.CLOUDFLARE_API_TOKEN;
  } catch {
    // Fallback to process.env for local development
    accountId = process.env.CLOUDFLARE_ACCOUNT_ID!;
    dbId = process.env.CLOUDFLARE_D1_DATABASE_ID!;
    token = process.env.CLOUDFLARE_API_TOKEN!;
  }

  const url = `https://api.cloudflare.com/client/v4/accounts/${accountId}/d1/database/${dbId}/query`;

  const res = await fetch(url, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ sql, params }),
  });

  const data = await res.json() as {
    success: boolean;
    errors?: { message: string }[];
    result?: unknown;
  };

  if (!res.ok || !data.success) {
    throw new Error(data.errors?.[0]?.message ?? `D1 error (HTTP ${res.status})`);
  }

  return data.result;
}
