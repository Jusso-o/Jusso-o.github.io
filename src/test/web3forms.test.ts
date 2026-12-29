import { afterEach, describe, expect, it, vi } from 'vitest';
import { sendContact } from '../lib/contact';

const valid = { name: 'Pessoa', email: 'pessoa@example.com', message: 'Gostaria de conversar sobre um projeto.', trap: '' };
afterEach(() => vi.unstubAllGlobals());
describe('Envio estático por Web3Forms', () => {
  it('recusa dados inválidos antes de enviar', async () => {
    const request = vi.fn(); vi.stubGlobal('fetch', request);
    await expect(sendContact({ ...valid, email: 'invalido' }, 'chave-de-teste')).rejects.toThrow();
    expect(request).not.toHaveBeenCalled();
  });
  it('não envia quando a chave não foi configurada', async () => {
    const request = vi.fn(); vi.stubGlobal('fetch', request);
    await expect(sendContact(valid, '')).rejects.toThrow('O formulário ainda não está configurado');
    expect(request).not.toHaveBeenCalled();
  });
  it('bloqueia o campo antispam preenchido sem indicar sucesso', async () => {
    const request = vi.fn(); vi.stubGlobal('fetch', request);
    await expect(sendContact({ ...valid, trap: 'spam' }, 'chave-de-teste')).rejects.toThrow();
    expect(request).not.toHaveBeenCalled();
  });
  it('envia campos válidos à API escolhida e só confirma sucesso explícito', async () => {
    const request = vi.fn().mockResolvedValue(new Response(JSON.stringify({ success: true }), { status: 200 }));
    vi.stubGlobal('fetch', request);
    await expect(sendContact(valid, 'chave-de-teste')).resolves.toEqual({ ok: true });
    expect(request).toHaveBeenCalledWith('https://api.web3forms.com/submit', expect.objectContaining({
      method: 'POST', body: JSON.stringify({ access_key: 'chave-de-teste', name: valid.name, email: valid.email, message: valid.message, subject: 'Novo contato no portfólio de Kauã', from_name: 'Portfólio de Kauã de Paiva Rodrigues', botcheck: false }),
    }));
  });
  it.each([200, 400, 429, 500])('não confirma entrega se a API retorna falha (%s)', async status => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response(JSON.stringify({ success: false }), { status })));
    await expect(sendContact(valid, 'chave-de-teste')).rejects.toThrow('Não foi possível enviar');
  });
  it('propaga falhas de rede para o status de erro', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('Falha de rede')));
    await expect(sendContact(valid, 'chave-de-teste')).rejects.toThrow('Falha de rede');
  });
});