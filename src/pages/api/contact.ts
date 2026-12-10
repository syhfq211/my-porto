import type { APIRoute } from 'astro';

export const prerender = false;

interface ContactPayload {
  name?: string;
  contact?: string;
  projectType?: string;
  brief?: string;
  website?: string; // honeypot
}

function jsonResponse(body: Record<string, unknown>, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

export const POST: APIRoute = async ({ request, locals }) => {
  let data: ContactPayload;
  try {
    data = (await request.json()) as ContactPayload;
  } catch {
    return jsonResponse({ ok: false, error: 'Format data tidak valid.' }, 400);
  }

  // Honeypot anti-spam: return 200 silently if filled by bots
  if (data.website && data.website.trim().length > 0) {
    return jsonResponse({ ok: true });
  }

  const name = (data.name ?? '').trim();
  const contact = (data.contact ?? '').trim();
  const projectType = (data.projectType ?? '').trim();
  const brief = (data.brief ?? '').trim();

  if (!name || !contact || !projectType || !brief) {
    return jsonResponse({ ok: false, error: 'Mohon lengkapi semua kolom yang wajib diisi.' }, 400);
  }

  if (name.length > 100 || contact.length > 120 || brief.length > 2000) {
    return jsonResponse({ ok: false, error: 'Panjang teks melebihi batas yang diizinkan.' }, 400);
  }

  const runtimeEnv = (locals as { runtime?: { env?: Record<string, string | undefined> } }).runtime?.env;
  const webhookUrl = runtimeEnv?.DISCORD_WEBHOOK_URL ?? import.meta.env.DISCORD_WEBHOOK_URL;

  if (!webhookUrl) {
    return jsonResponse(
      {
        ok: false,
        error: 'Layanan formulir belum aktif. Silakan hubungi langsung lewat Email atau Discord.',
      },
      503
    );
  }

  const discordPayload = {
    username: 'sureispace Brief',
    embeds: [
      {
        title: `Brief Projek Baru — ${projectType}`,
        color: 0x8c4f32,
        fields: [
          { name: 'Nama', value: name, inline: true },
          { name: 'Kontak', value: contact, inline: true },
          { name: 'Jenis Projek', value: projectType, inline: false },
          { name: 'Deskripsi Singkat', value: brief, inline: false },
        ],
        timestamp: new Date().toISOString(),
      },
    ],
  };

  try {
    const res = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(discordPayload),
    });

    if (!res.ok) {
      return jsonResponse(
        { ok: false, error: 'Gagal meneruskan pesan. Coba lagi atau gunakan Email/Discord.' },
        502
      );
    }

    return jsonResponse({ ok: true });
  } catch {
    return jsonResponse(
      { ok: false, error: 'Terjadi gangguan jaringan saat mengirim brief.' },
      502
    );
  }
};
