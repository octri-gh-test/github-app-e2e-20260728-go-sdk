#!/usr/bin/env node
// AUTO-GENERATED. Schema-faithful SDK mock server; Node.js 20+.
import { readFileSync } from "node:fs";
import { createServer } from "node:http";

const portIndex = process.argv.indexOf("--port");
const PORT = portIndex >= 0 ? Number(process.argv[portIndex + 1]) : Number(process.env.PORT || 0);

const ROUTES = JSON.parse(readFileSync(new URL("./mock-routes.json", import.meta.url), "utf8"));
const META = JSON.parse(readFileSync(new URL("./mock-meta.json", import.meta.url), "utf8"));
const compiled = ROUTES.map((route) => ({
  ...route,
  regex: new RegExp(route.regexSource),
}));

function decodeRoutingPath(pathname) {
  try {
    return decodeURIComponent(String(pathname).replace(/%2F/gi, "%252F"));
  } catch {
    return String(pathname);
  }
}

function writeHeaders(res, status, contentType, length) {
  const headers = {
    "Content-Type": contentType,
    "X-Mock-Server": META.title,
    "X-Request-ID": "req_mock_123",
  };
  if (length !== null) headers["Content-Length"] = length;
  res.writeHead(status, headers);
}

function sendMode(res, mode, requestedStatus) {
  const status = requestedStatus || Number(mode.statusCode) || 200;
  if (mode.decoderKind === "empty" || status === 204) {
    writeHeaders(res, status === 204 ? 204 : status, mode.mediaType || "application/octet-stream", 0);
    res.end();
    return;
  }
  if (mode.decoderKind === "sse") {
    writeHeaders(res, status, "text/event-stream; charset=utf-8", null);
    res.write("data: " + JSON.stringify(mode.example) + "\n\n");
    res.end("data: [DONE]\n\n");
    return;
  }
  if (mode.decoderKind === "bytes") {
    const payload = Buffer.from(mode.bodyBase64 || "", "base64");
    writeHeaders(res, status, mode.mediaType || "application/octet-stream", payload.length);
    res.end(payload);
    return;
  }
  const payload =
    mode.decoderKind === "json"
      ? JSON.stringify(mode.example)
      : String(mode.example === null || mode.example === undefined ? "" : mode.example);
  const contentType = mode.mediaType || (mode.decoderKind === "json" ? "application/json" : "text/plain");
  writeHeaders(res, status, contentType, Buffer.byteLength(payload));
  res.end(payload);
}

function readRawBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    req.on("data", (chunk) => chunks.push(Buffer.from(chunk)));
    req.on("end", () => resolve(Buffer.concat(chunks)));
    req.on("error", reject);
  });
}

function parseMultipartFields(raw, contentType) {
  const boundary = /boundary=(?:"([^"]+)"|([^;]+))/i.exec(contentType);
  if (!boundary) return {};
  const marker = "--" + (boundary[1] || boundary[2]);
  const result = {};
  for (const part of raw.toString("latin1").split(marker)) {
    const name = /\r?\nContent-Disposition:[^\r\n]*\bname="([^"]+)"/i.exec(part)?.[1];
    if (!name) continue;
    const split = part.search(/\r?\n\r?\n/);
    const value = split < 0 ? "" : part.slice(split).replace(/^\r?\n\r?\n/, "").replace(/\r?\n--?$/, "");
    if (name in result) result[name] = Array.isArray(result[name]) ? [...result[name], value] : [result[name], value];
    else result[name] = value;
  }
  return result;
}

function parseBody(raw, contentType) {
  if (raw.length === 0) return null;
  const normalized = contentType.toLowerCase();
  if (normalized.includes("json")) {
    try {
      return JSON.parse(raw.toString("utf8"));
    } catch {
      return { __unparseable: raw.toString("utf8") };
    }
  }
  if (normalized.startsWith("multipart/form-data")) return parseMultipartFields(raw, contentType);
  if (normalized.startsWith("application/x-www-form-urlencoded")) {
    return Object.fromEntries(new URLSearchParams(raw.toString("utf8")));
  }
  return raw;
}

function selectRequestMode(route, contentType) {
  const normalized = contentType.toLowerCase();
  return (
    route.requestModes.find((mode) => normalized.startsWith(mode.mediaType.toLowerCase())) ||
    route.requestModes[0] ||
    null
  );
}

function selectResponseMode(route, url, req, body) {
  const explicit = url.searchParams.get("__mockMediaType");
  const explicitStatus = url.searchParams.get("__mockResponseStatus");
  if (explicit || explicitStatus) {
    const selected = route.responseModes.find(
      (mode) =>
        (!explicit || mode.mediaType === explicit) &&
        (!explicitStatus || mode.statusCode === explicitStatus),
    );
    if (selected) return selected;
  }
  if (route.streamSelector && body && body[route.streamSelector.wireName] === route.streamSelector.value) {
    const selected = route.responseModes.find((mode) => mode.decoderKind === "sse");
    if (selected) return selected;
  }
  const accept = String(req.headers.accept || "");
  if (accept) {
    const selected = route.responseModes.find((mode) => mode.mediaType && accept.includes(mode.mediaType));
    if (selected) return selected;
  }
  return route.responseModes[route.defaultResponseIndex] || route.responseModes[0];
}

function sendValidationError(res, details) {
  sendMode(
    res,
    {
      decoderKind: "json",
      mediaType: "application/json",
      example: { error: "Validation failed", details, statusCode: 422 },
    },
    422,
  );
}

const server = createServer(async (req, res) => {
  const method = String(req.method || "GET").toUpperCase();
  const url = new URL(req.url || "/", "http://localhost");
  if (method === "GET" && url.pathname === "/__routes") {
    sendMode(res, {
      decoderKind: "json",
      mediaType: "application/json",
      example: compiled.map((route) => ({
        operationId: route.operationId,
        method: route.method,
        path: route.pathTemplate,
        responseModes: route.responseModes.map((mode) => mode.mediaType),
      })),
    });
    return;
  }

  const routingPath = decodeRoutingPath(url.pathname);
  const route = compiled.find((candidate) => candidate.method === method && candidate.regex.test(routingPath));
  if (!route) {
    sendMode(res, {
      decoderKind: "json",
      mediaType: "application/json",
      example: { error: "No mock route for " + method + " " + url.pathname, statusCode: 404 },
    }, 404);
    return;
  }

  const missingQuery = route.queryParameters
    .filter((parameter) => parameter.required && !url.searchParams.has(parameter.wireName))
    .map((parameter) => ({ field: parameter.wireName, type: "required", message: "missing required query parameter" }));
  const missingHeaders = route.headerParameters
    .filter((parameter) => parameter.required && req.headers[parameter.wireName.toLowerCase()] === undefined)
    .map((parameter) => ({ field: parameter.wireName, type: "required", message: "missing required header" }));
  if (missingQuery.length || missingHeaders.length) {
    sendValidationError(res, [...missingQuery, ...missingHeaders]);
    return;
  }

  const contentType = String(req.headers["content-type"] || "");
  const rawBody = await readRawBody(req);
  const body = parseBody(rawBody, contentType);
  const requestMode = selectRequestMode(route, contentType);
  if (requestMode?.required && body === null) {
    sendValidationError(res, [{ field: "body", type: "required", message: "missing required request body" }]);
    return;
  }
  const missingBody = (requestMode?.requiredFields || [])
    .filter((field) => !body || typeof body !== "object" || body[field] === undefined)
    .map((field) => ({ field, type: "required", message: "missing required body field" }));
  if (missingBody.length) {
    sendValidationError(res, missingBody);
    return;
  }

  const forcedStatus = url.searchParams.get("__mockStatus");
  if (forcedStatus) {
    const modes = route.errorResponses[forcedStatus];
    const requestedType = url.searchParams.get("__mockMediaType");
    const mode = modes?.find((candidate) => candidate.mediaType === requestedType) || modes?.[0] || {
      decoderKind: "json",
      mediaType: "application/json",
      example: { error: "Forced status " + forcedStatus, statusCode: Number(forcedStatus) || 500 },
    };
    sendMode(res, mode, Number(forcedStatus) || 500);
    return;
  }

  const pathMatch = route.regex.exec(routingPath) || [];
  const pathValues = Object.fromEntries(
    route.pathParams.map((name, index) => [
      name,
      decodeURIComponent(pathMatch.groups?.["sdkPath" + index] || ""),
    ]),
  );
  const selected = selectResponseMode(route, url, req, body);
  if (!selected) {
    sendMode(res, { decoderKind: "empty", mediaType: null, example: null }, 204);
    return;
  }
  if (selected.decoderKind === "json" && selected.example && typeof selected.example === "object" && !Array.isArray(selected.example)) {
    const example = { ...selected.example };
    for (const [key, value] of Object.entries(pathValues)) if (key in example) example[key] = value;
    if (body && typeof body === "object" && !Buffer.isBuffer(body)) {
      for (const [key, value] of Object.entries(body)) if (key in example) example[key] = value;
    }
    sendMode(res, { ...selected, example });
    return;
  }
  sendMode(res, selected);
});

server.listen(PORT, "127.0.0.1", () => {
  const address = server.address();
  process.stdout.write(JSON.stringify({ port: address.port, routes: compiled.length, title: META.title }) + "\n");
});

for (const signal of ["SIGINT", "SIGTERM"]) {
  process.on(signal, () => server.close(() => process.exit(0)));
}
