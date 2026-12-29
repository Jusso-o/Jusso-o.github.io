import { contactSchema } from './contact-schema';

// Web3Forms documents this as a public, browser-side form access key.
export async function sendContact(data: ReturnType<typeof contactSchema.parse>, accessKey: string) {
  const contact = contactSchema.parse(data);
  if (contact.trap) throw new Error('Não foi possível enviar. Confira os campos.');
  if (!accessKey.trim()) throw new Error('O formulário ainda não está configurado. Entre em contato por e-mail.');
  const response = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    signal: AbortSignal.timeout(15000),
    body: JSON.stringify({
      access_key: accessKey.trim(),
      name: contact.name,
      email: contact.email,
      message: contact.message,
      subject: 'Novo contato no portfólio de Kauã',
      from_name: 'Portfólio de Kauã de Paiva Rodrigues',
      botcheck: false,
    }),
  });
  const result: unknown = await response.json();
  if (!response.ok || !result || typeof result !== 'object' || !('success' in result) || result.success !== true) {
    throw new Error('Não foi possível enviar. Tente novamente ou entre em contato por e-mail.');
  }
  return { ok: true };
}