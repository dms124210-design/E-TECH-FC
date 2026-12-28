/**
 * React Flight reply encoding for Server-Action responses.
 *
 * When the browser calls a Server Action (`callServer(id, args)`), it POSTs the encoded
 * arguments with a `Next-Action: <id>` header and expects a `text/x-component` stream back.
 * The stream is a sequence of `id:json` rows; row 0 marks the action result root (`$@1`)
 * and row 1 carries the returned value.
 *
 * formatActionResult({ success: true }) -> `0:{"a":"$@1"}\n1:{"success":true}\n`
 */

function esc(s: string): string {
  return s.replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/\n/g, '\\n').replace(/\r/g, '\\r');
}

/** Serialise a plain value into a Flight chunk. Dates are turned into ISO strings. */
export function flightSerialize(value: any): string {
  const seen = new WeakSet();
  const enc = (v: any): string => {
    if (v === undefined) return 'null';
    if (v === null) return 'null';
    if (typeof v === 'number') return Number.isFinite(v) ? String(v) : 'null';
    if (typeof v === 'boolean') return v ? 'true' : 'false';
    if (typeof v === 'string') return '"' + esc(v) + '"';
    if (v instanceof Date) return '"' + v.toISOString() + '"';
    if (Array.isArray(v)) return '[' + v.map(enc).join(',') + ']';
    if (typeof v === 'object') {
      if (seen.has(v)) return 'null';
      seen.add(v);
      const parts: string[] = [];
      for (const k of Object.keys(v)) {
        if (typeof v[k] === 'function' || v[k] === undefined) continue;
        parts.push('"' + esc(k) + '":' + enc(v[k]));
      }
      return '{' + parts.join(',') + '}';
    }
    return 'null';
  };
  return enc(value);
}

export function formatActionResult(value: any): string {
  return '0:{"a":"$@1","f":"","b":""}\n1:' + flightSerialize(value) + '\n';
}

export function formatActionError(message: string): string {
  return formatActionResult({ success: false, error: message });
}

/**
 * Decode the arguments the browser encoded with `encodeReply(args)`.
 *  - JSON body:        `[arg0, arg1]`
 *  - multipart body:   fields "0", "1", ... each holding one JSON-encoded argument
 * Returns [] when nothing can be decoded.
 */
export function decodeActionArgs(body: any): any[] {
  if (body == null) return [];
  if (Array.isArray(body)) return body;
  if (typeof body === 'string') {
    const t = body.trim();
    if (!t) return [];
    try {
      const parsed = JSON.parse(t);
      return Array.isArray(parsed) ? parsed : [parsed];
    } catch {
      return [t];
    }
  }
  if (typeof body === 'object') {
    const keys = Object.keys(body)
      .filter((k) => /^\d+$/.test(k))
      .sort((a, b) => Number(a) - Number(b));
    if (keys.length) {
      return keys.map((k) => {
        const v = body[k];
        if (typeof v === 'string') {
          try {
            return JSON.parse(v);
          } catch {
            return v;
          }
        }
        return v;
      });
    }
    return [body];
  }
  return [];
}
