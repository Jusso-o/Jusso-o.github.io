import { z } from 'zod';
export const contactSchema = z.object({
  name: z.string().trim().min(1, 'Informe seu nome.').max(100, 'Use até 100 caracteres.'),
  email: z.string().trim().email('Informe um e-mail válido.').max(255),
  message: z.string().trim().min(10, 'Escreva pelo menos 10 caracteres.').max(3000, 'Use até 3.000 caracteres.'),
  trap: z.string().max(100).default(''),
});
