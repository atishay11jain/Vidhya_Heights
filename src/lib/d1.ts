const CF_BASE = () =>
  `https://api.cloudflare.com/client/v4/accounts/${process.env.CLOUDFLARE_ACCOUNT_ID}/d1/database/${process.env.CLOUDFLARE_D1_DATABASE_ID}`;

export async function d1Query(
  sql: string,
  params: (string | number | null)[] = [],
) {
  const res = await fetch(`${CF_BASE()}/query`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${process.env.CLOUDFLARE_API_TOKEN}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ sql, params }),
    cache: 'no-store',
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
