function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) && email.length <= 200;
}

function sanitizeText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

export async function onRequestPost(context: { request: Request }): Promise<Response> {
  try {
    const body = (await context.request.json()) as Record<string, unknown>;

    if (typeof body.companyWebsite === 'string' && body.companyWebsite.trim().length > 0) {
      return Response.json({ ok: true, referenceId: 'ENQ-RECEIVED' }, { status: 200 });
    }

    const renderedAt = Number(body.renderedAt || 0);
    if (renderedAt > 0 && Date.now() - renderedAt < 1200) {
      return Response.json(
        { error: 'Please review your enquiry details before submitting.' },
        { status: 400 }
      );
    }

    const fullName = sanitizeText(body.fullName, 120);
    const email = sanitizeText(body.email, 200);
    const projectDescription = sanitizeText(body.projectDescription, 3000);
    const consentAccepted = body.consentAccepted === true;
    const servicesRequired = Array.isArray(body.servicesRequired)
      ? body.servicesRequired
          .filter((s: unknown): s is string => typeof s === 'string')
          .map((s: string) => s.trim().slice(0, 120))
          .slice(0, 20)
      : [];

    if (fullName.length < 2) {
      return Response.json({ error: 'Please provide your full name.' }, { status: 400 });
    }
    if (!isValidEmail(email)) {
      return Response.json({ error: 'Please enter a valid email address.' }, { status: 400 });
    }
    if (servicesRequired.length === 0) {
      return Response.json(
        { error: 'Please select at least one required service.' },
        { status: 400 }
      );
    }
    if (projectDescription.length < 10) {
      return Response.json(
        { error: 'Please include a brief overview of your project requirements.' },
        { status: 400 }
      );
    }
    if (!consentAccepted) {
      return Response.json(
        { error: 'Please confirm consent to our Privacy Policy before submitting.' },
        { status: 400 }
      );
    }

    const referenceId = `ENQ-${Date.now().toString(36).toUpperCase()}`;
    return Response.json(
      {
        ok: true,
        referenceId,
        message: 'Thank you. Your consultation request has been received by Coders Rank Studios.',
      },
      { status: 201 }
    );
  } catch {
    return Response.json({ error: 'Invalid enquiry payload.' }, { status: 400 });
  }
}
