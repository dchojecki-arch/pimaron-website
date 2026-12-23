import { jwtVerify, type JWTVerifyGetKey } from "npm:jose@5";

export interface VerifiedUser {
  name: string;
  email: string;
  groups: string[];
  overage: boolean;
}

export class TokenError extends Error {}

function text(value: unknown): string {
  return typeof value === "string" ? value : "";
}

/**
 * Verifies a Microsoft Entra ID token: RS256 signature, issuer and tenant of
 * this organisation only, audience of this app only, not expired.
 */
export async function verifyIdToken(
  token: string,
  opts: { tenantId: string; clientId: string; getKey: JWTVerifyGetKey; now?: Date },
): Promise<VerifiedUser> {
  if (token === "") throw new TokenError("missing token");

  let payload: Record<string, unknown>;
  try {
    const result = await jwtVerify(token, opts.getKey, {
      algorithms: ["RS256"],
      issuer: `https://login.microsoftonline.com/${opts.tenantId}/v2.0`,
      audience: opts.clientId,
      currentDate: opts.now,
    });
    payload = result.payload;
  } catch {
    throw new TokenError("invalid token");
  }

  if (payload.tid !== opts.tenantId) throw new TokenError("wrong tenant");

  const rawGroups = payload.groups;
  const groups = Array.isArray(rawGroups)
    ? rawGroups.filter((g): g is string => typeof g === "string")
    : [];

  const claimNames = payload._claim_names;
  // Too many groups to fit in the token: Entra leaves `groups` out and flags it instead.
  const flagged = payload.hasgroups === true ||
    (typeof claimNames === "object" && claimNames !== null && "groups" in claimNames);
  const overage = !Array.isArray(rawGroups) && flagged;

  return {
    name: text(payload.name),
    email: text(payload.preferred_username),
    groups,
    overage,
  };
}
