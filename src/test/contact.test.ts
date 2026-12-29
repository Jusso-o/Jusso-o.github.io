import { describe, expect, it } from 'vitest';
import { contactSchema } from '../lib/contact-schema';
const valid = { name: 'Pessoa', email: 'pessoa@example.com', message: 'Gostaria de conversar sobre um projeto.' };
describe('Validação do contato', () => {
  it('aceita um contato válido e remove espaços', () => { expect(contactSchema.parse({ ...valid, name: ' Pessoa ' }).name).toBe('Pessoa'); });
  it('recusa nome vazio', () => { expect(contactSchema.safeParse({ ...valid, name: ' ' }).success).toBe(false); });
  it('recusa e-mail inválido', () => { expect(contactSchema.safeParse({ ...valid, email: 'invalido' }).success).toBe(false); });
  it('recusa mensagem curta', () => { expect(contactSchema.safeParse({ ...valid, message: 'Oi' }).success).toBe(false); });
  it('recusa mensagem com mais de 3000 caracteres', () => { expect(contactSchema.safeParse({ ...valid, message: 'a'.repeat(3001) }).success).toBe(false); });
});
