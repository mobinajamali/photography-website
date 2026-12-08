function startAuth(env) {
  if (!env.GITHUB_CLIENT_ID) {
    return new Response("Missing GITHUB_CLIENT_ID", { status: 500 });
  }

  const state = crypto.randomUUID();
  const url = new URL("https://github.com/login/oauth/authorize");
  url.searchParams.set("client_id", env.GITHUB_CLIENT_ID);
  url.searchParams.set("scope", "repo user");
  url.searchParams.set("state", state);

  return new Response(null, {
    status: 302,
    headers: {
      Location: url.toString(),
      "Set-Cookie": `oauth_state=${state}; Path=/; HttpOnly; Secure; SameSite=Lax`,
    },
  });
}

async function finishAuth(request, env) {
  const url = new URL(request.url);
  const code = url.searchParams.get("code");
  const state = url.searchParams.get("state");
  const cookieHeader = request.headers.get("Cookie") || "";
  const storedState = cookieHeader.match(/(?:^|;\s*)oauth_state=([^;]+)/)?.[1];

  if (!state || !storedState || state !== storedState) {
    return new Response("Invalid OAuth state", { status: 403 });
  }

  let status = "error";
  let content = { message: url.searchParams.get("error") || "missing code" };

  if (code && !url.searchParams.get("error")) {
    if (!env.GITHUB_CLIENT_ID || !env.GITHUB_CLIENT_SECRET) {
      content = { message: "Missing GitHub OAuth secrets on Cloudflare" };
    } else {
      const res = await fetch("https://github.com/login/oauth/access_token", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          client_id: env.GITHUB_CLIENT_ID,
          client_secret: env.GITHUB_CLIENT_SECRET,
          code,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && typeof data.access_token === "string" && data.access_token) {
        status = "success";
        content = { token: data.access_token, provider: "github" };
      } else {
        content = {
          message: data.error_description || data.error || `HTTP ${res.status}`,
        };
      }
    }
  }

  const message = `authorization:github:${status}:${JSON.stringify(content)}`;
  const safeMessage = JSON.stringify(message).replace(/</g, "\\u003c");

  return new Response(
    `<!DOCTYPE html>
<html>
  <body>
    <p>Signing you in&hellip;</p>
    <script>
      (function () {
        const allowed = window.location.origin;
        const message = ${safeMessage};
        function receive(e) {
          if (e.origin !== allowed || e.source !== window.opener) return;
          if (e.data === "authorizing:github" && window.opener) {
            window.opener.postMessage(message, allowed);
          }
        }
        window.addEventListener("message", receive, false);
        if (window.opener) window.opener.postMessage("authorizing:github", allowed);
      })();
    </script>
  </body>
</html>`,
    {
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "Set-Cookie": "oauth_state=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Lax",
      },
    }
  );
}

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);

    if (pathname === "/api/auth" || pathname === "/api/auth/") {
      return startAuth(env);
    }
    if (pathname === "/api/auth/callback" || pathname === "/api/auth/callback/") {
      return finishAuth(request, env);
    }

    return env.ASSETS.fetch(request);
  },
};
