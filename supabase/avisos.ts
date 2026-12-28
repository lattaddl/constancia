import { createClient } from "npm:@supabase/supabase-js@2";
import webpush from "npm:web-push@3.6.7";
const env = (k: string) => Deno.env.get(k)!;
const sb = createClient(env("SUPABASE_URL"), env("SUPABASE_SERVICE_ROLE_KEY"));

Deno.serve(async (req) => {
  const { data: c, error: e1 } = await sb.from("config_privada").select("*").single();
  if (e1) return new Response("config", { status: 500 });
  if (req.headers.get("x-cron") !== c.cron_secret) return new Response("no", { status: 401 });
  if (!c.vapid_publica) {
    const k = webpush.generateVAPIDKeys();
    c.vapid_publica = k.publicKey;
    c.vapid_privada = k.privateKey;
    const { error } = await sb.from("config_privada").update({ vapid_publica: k.publicKey, vapid_privada: k.privateKey }).eq("id", 1);
    if (error) return new Response("claves", { status: 500 });
  }
  webpush.setVapidDetails(env("SUPABASE_URL"), c.vapid_publica, c.vapid_privada);
  const { data: subs, error } = await sb.from("push").select("*");
  if (error) return new Response(error.message, { status: 500 });
  for (const s of subs) try {
    const p = Object.fromEntries(new Intl.DateTimeFormat("en-CA", { timeZone: s.tz, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date()).map((x) => [x.type, x.value]));
    const hoy = `${p.year}-${p.month}-${p.day}`;
    if (s.enviado === hoy) continue;
    const { data: fila } = await sb.from("datos").select("data").eq("user_id", s.user_id).maybeSingle();
    const D = fila?.data;
    if (!D || `${p.hour}:${p.minute}` < D.aviso) continue;
    const d = new Date(hoy + "T12:00Z");
    const man = new Date(d.getTime() + 864e5).toISOString().slice(0, 10);
    const toca = (D.gym.includes(d.getUTCDay()) && !D.mov[hoy]) || Object.values(D.mov).includes(hoy);
    const lineas: string[] = [];
    if (toca) lineas.push("Hoy toca gimnasio.");
    for (const x of D.dias[hoy]?.tareas ?? []) if (!x.ok) lineas.push("Tarea: " + x.t);
    for (const x of D.dias[hoy]?.escuela ?? []) lineas.push("Hoy: " + x.t);
    for (const x of D.dias[man]?.escuela ?? []) lineas.push("Mañana: " + x.t);
    if (!lineas.length) continue;
    await webpush.sendNotification(s.sub, JSON.stringify({ body: lineas.join("\n").slice(0, 500) }));
    await sb.from("push").update({ enviado: hoy }).eq("endpoint", s.endpoint);
  } catch (e) {
    if ([404, 410].includes((e as { statusCode?: number }).statusCode ?? 0)) await sb.from("push").delete().eq("endpoint", s.endpoint);
    else console.error(e);
  }
  return new Response("ok");
});
