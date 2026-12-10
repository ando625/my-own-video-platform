import { expect, test } from "@playwright/test";

for (const path of ["/login", "/admin", "/api/admin/courses"]) {
  test(`E2E-060: ${path} の応答に防御用のヘッダーが付く`, async ({
    request,
  }) => {
    const headers = (await request.get(path)).headers();

    expect(headers["content-security-policy"]).toContain(
      "frame-ancestors 'none'",
    );
    expect(headers["x-frame-options"]).toBe("DENY");
    expect(headers["x-content-type-options"]).toBe("nosniff");
    expect(headers["referrer-policy"]).toBe("strict-origin-when-cross-origin");
    expect(headers["x-powered-by"]).toBeUndefined();
  });
}
