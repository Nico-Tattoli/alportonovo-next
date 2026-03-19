export async function POST(request: Request) {
  const payload = (await request.json()) as Record<string, string | undefined>;

  if (!payload.name || !payload.email || !payload.message) {
    return Response.json(
      {
        message: 'Compila almeno nome, email e messaggio prima di inviare la richiesta.'
      },
      { status: 400 }
    );
  }

  return Response.json({
    message:
      'Richiesta ricevuta. Collega questa route a Resend, Nodemailer o al tuo CRM per gestire l’invio reale in produzione.'
  });
}
