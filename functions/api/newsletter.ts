function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) && email.length <= 200;
}

export async function onRequestPost(context: { request: Request }): Promise<Response> {
  try {
    const body = (await context.request.json()) as Record<string, unknown>;

    if (typeof body.website === 'string' && body.website.trim().length > 0) {
      return Response.json({ ok: true }, { status: 200 });
    }

    const email = typeof body.email === 'string' ? body.email.trim().slice(0, 200) : '';
    const consent = body.consent === true;

    if (!isValidEmail(email)) {
      return Response.json(
        { error: 'Please enter a valid business email address.' },
        { status: 400 }
      );
    }
    if (!consent) {
      return Response.json(
        { error: 'Please accept email updates consent.' },
        { status: 400 }
      );
    }

    return Response.json(
      {
        ok: true,
        message: 'Subscribed to Coders Rank Studios quarterly editorial briefings.',
      },
      { status: 201 }
    );
  } catch {
    return Response.json({ error: 'Invalid subscription payload.' }, { status: 400 });
  }
}
