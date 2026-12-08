/**
 * Classificador de documentos (porta do sistema anterior + extras):
 * boleto / nota fiscal / comprovante, com extração de linha digitável, valor, vencimento e PIX copia-e-cola.
 */
import { findBoletoInText, findPixInText, parseBoleto, parseChargeReceipt, parsePix, parseMoneyInput, type AttachmentSlot } from '@nopaper/shared';
import { pdfToRows, pdfToText } from './pdf.js';
import { ocrDocument, scanCodes } from './ocr.js';

export type Kind = AttachmentSlot | 'unknown';
export interface Classification {
  kind: Kind;
  confidence: 'high' | 'medium' | 'low';
  reasons: string[];
  barcode: string | null;
  amount: string | null;
  dueDate: string | null;
  pixCode: string | null;
  pixKey: string | null;
  beneficiary: string | null;
  invoiceKey: string | null;
  textLength: number;
}

const STRONG_PROOF = [
  'autenticação eletrônica', 'autenticacao eletronica', 'autenticação do comprovante', 'autenticacao do comprovante',
  'comprovante de pagamento', 'comprovante pix', 'pix recebido', 'pix enviado', 'pagamento pix', 'id da transação',
  'id da transacao', 'id transação', 'id transacao', 'internet banking sicredi', 'comprovante de pagamento - simples nacional',
  'comprovante de pagamento de darf', 'ted outra titularidade', 'ted mesma titularidade', 'valor pago (r$)', 'data do pagamento:',
  'data da transação:', 'data da transacao:', 'contas de consumo', 'via sispag', 'via internet banking', 'tipo de transferência',
  'tipo de transferencia', 'comprovante de transferência', 'comprovante de transferencia',
];
const STRONG_INVOICE = [
  'danfe', 'nota fiscal eletrônica', 'nota fiscal eletronica', 'nota fiscal de serviços eletrônica', 'nota fiscal de servicos eletronica',
  'nfcom', 'nfs-e', 'nfse', 'nf-e nº', 'nfe nº', 'nf-e n', 'chave de acesso',
  'documento auxiliar da nota fiscal fatura de serviços de comunicação eletrônica',
  'documento auxiliar da nota fiscal fatura de servicos de comunicacao eletronica',
];
const STRONG_BOLETO = [
  'autenticação mecânica', 'autenticacao mecanica', 'documento de arrecadação', 'documento de arrecadacao', 'guia de recolhimento',
  'documento de arrecadação do simples nacional', 'documento de arrecadacao do simples nacional',
  'documento de arrecadação de receitas federais', 'documento de arrecadacao de receitas federais',
  'guia da previdência social', 'guia da previdencia social', 'guia do fgts digital',
];
const WEAK_BOLETO = ['linha digitável', 'linha digitavel', 'pagável em qualquer banco', 'pagavel em qualquer banco', 'ficha de compensação', 'ficha de compensacao', 'nosso número', 'nosso numero', 'boleto'];
/** Fatura de concessionária de energia ou de água/esgoto. */
const UTILITY = ['nota fiscal eletrônica de energia elétrica', 'nota fiscal eletronica de energia eletrica', 'fatura de energia', 'kwh', 'água e esgoto', 'agua e esgoto', 'saneamento', 'hidrômetro', 'hidrometro'];
/** Holerite do contador (vai no lugar da nota fiscal nas contas de salário). */
const PAYSLIP = ['recibo de pagamento de salário', 'recibo de pagamento de salario', 'demonstrativo de pagamento de salário', 'demonstrativo de pagamento de salario', 'recibo de pagamento de pro-labore', 'recibo de pagamento de pró-labore', 'holerite'];
const WEAK_INVOICE = ['fatura de serviço', 'fatura de servico', 'dados da duplicata', 'danfe', 'nota fiscal eletrônica', 'nota fiscal eletronica', 'nfcom', 'danfse', 'nfs-e', 'nfse', 'nota fiscal de serviços', 'nota fiscal de servicos', 'chave de acesso', 'modelo 55', 'modelo 62', 'modelo 65'];
const WEAK_PROOF = ['comprovante', 'transferência', 'transferencia', 'pix recebido', 'pix enviado', 'comprovante pix', 'ted ', 'doc ', 'recibo de pagamento', 'pagamento efetuado', 'pagamento realizado', 'id da transação', 'id da transacao'];

const hits = (text: string, list: string[]) => list.filter((k) => text.includes(k)).slice(0, 3);

function byFilename(name: string): { kind: Kind; reasons: string[] } {
  const n = ` ${name.toLowerCase()} `;
  if (/comprovante|recibo|pgto|pago|\bpix\b|\bted\b/.test(n)) return { kind: 'payment_proof', reasons: ['nome do arquivo'] };
  if (/nfcom|nfse|nfe|danfe| nf |nota/.test(n)) return { kind: 'invoice', reasons: ['nome do arquivo'] };
  if (/boleto|fatura|darf|das |ipva|fgts|guia/.test(n)) return { kind: 'boleto', reasons: ['nome do arquivo'] };
  return { kind: 'unknown', reasons: ['nenhum padrão reconhecido'] };
}

function extractExtras(text: string) {
  const pixFound = findPixInText(text);
  let pixCode: string | null = null, pixKey: string | null = null, pixAmount: string | null = null;
  if (pixFound) {
    const p = parsePix(pixFound);
    if (p.crcValid) { pixCode = pixFound; pixKey = p.key; pixAmount = p.amount; }
  }
  const nfKey = text.replace(/[ .]/g, '').match(/(?<!\d)(\d{2}\d{4}\d{14}(?:55|57|62|65|66)\d{3}\d{9}\d{10})(?!\d)/);
  let amount: string | null = null;
  const valueRe = /(valor\s+(?:total\s+)?(?:do\s+documento|da\s+nota|a\s+pagar|cobrado|total|pago)[^\d\n]{0,40})(\d{1,3}(?:\.\d{3})*,\d{2})/i;
  // guias do governo (FGTS Digital, DAS, DARF): o rótulo fica numa linha e o valor/data na seguinte
  const GUIDE_VALUE = /(?:valor\s+a\s+recolher|total\s+da\s+guia|valor\s+total\s+do\s+documento)[^\d\n]{0,20}\n?[ \t]*(?:r\$\s*)?(\d{1,3}(?:\.\d{3})*,\d{2})(?!\d)/i;
  const vm = text.match(valueRe) ?? text.match(GUIDE_VALUE);
  if (vm) amount = parseMoneyInput(vm[vm.length - 1]!);
  let dueDate: string | null = null;
  // Guia do FGTS lida por OCR: os títulos de duas colunas viram uma linha só, e a data aparece no fim
  // da linha de baixo, depois do título da coluna ao lado ("… Razão Social do Empregador 18/12/2026")
  const dm = text.match(/vencimento[^\d\n]{0,30}(\d{2})\/(\d{2})\/(\d{4})/i) ?? text.match(/(?:pagar\s+(?:este\s+documento\s+)?|para\s+pagamento\s+)at[ée][^\d\n]{0,20}\n?[ \t]*(\d{2})\/(\d{2})\/(\d{4})/i)
    ?? text.match(/pagar\s+este\s+documento\s+at[ée][^\d\n]{0,20}\n[^\d\n]{0,100}(\d{2})\/(\d{2})\/(\d{4})/i);
  if (dm) dueDate = `${dm[3]}-${dm[2]}-${dm[1]}`;
  const bm = text.match(/(?:benefici[aá]rio|cedente|raz[aã]o social)[\s:\-]{0,60}([A-ZÀ-Ü0-9][^\n]{3,80})/i);
  // "Razão Social do Empregador": o rótulo continua, não é o nome de quem recebe
  const beneficiary = bm?.[1]?.trim() && !/^d[aeo]s?\s/i.test(bm[1]) ? bm[1].trim() : null;
  return { pixCode, pixKey, pixAmount, invoiceKey: nfKey?.[1] ?? null, amount, dueDate, beneficiary };
}

const BASE: Classification = {
  kind: 'unknown', confidence: 'low', reasons: [], barcode: null, amount: null, dueDate: null,
  pixCode: null, pixKey: null, beneficiary: null, invoiceKey: null, textLength: 0,
};

/**
 * Classifica pelo texto do documento (extraído do PDF ou lido por OCR). Sem texto útil ou sem
 * nenhum sinal conhecido → `unknown` (quem chama decide o próximo passo: OCR, nome do arquivo).
 */
/** Teto do texto analisado: um documento de cobrança cabe com folga, e as buscas ficam com tempo previsível. */
const MAX_TEXT = 200_000;

export function classifyText(input: string): Classification {
  const raw = input.length > MAX_TEXT ? input.slice(0, MAX_TEXT) : input;
  const base: Classification = { ...BASE, textLength: raw.length };
  if (raw.trim().length < 20) return base;
  const text = raw.toLowerCase();
  const extras = extractExtras(raw);
  const withBoleto = (kind: Kind, confidence: Classification['confidence'], reasons: string[]) => {
    const line = findBoletoInText(raw);
    const info = line ? parseBoleto(line) : null;
    return {
      ...base, kind, confidence, reasons, barcode: line,
      amount: info?.amount ?? extras.pixAmount ?? extras.amount,
      dueDate: info?.dueDate ?? extras.dueDate,
      pixCode: extras.pixCode, pixKey: extras.pixKey, beneficiary: extras.beneficiary, invoiceKey: extras.invoiceKey,
    };
  };

  let h = hits(text, STRONG_PROOF);
  if (h.length) return { ...base, kind: 'payment_proof', confidence: 'high', reasons: h, amount: extras.amount };
  h = hits(text, STRONG_INVOICE);
  if (h.length) {
    // nota que já traz o boleto (fatura de luz, telefone): o código, o valor e o vencimento dele são aproveitados
    const line = findBoletoInText(raw);
    const info = line ? parseBoleto(line) : null;
    // Fatura de luz ou de água: a nota e o boleto são o mesmo papel, e ele é guardado como boleto
    // (pedido do usuário; nas faturas reais dele, Copel e Sanepar estavam todas na vaga do boleto).
    // Vale só com código de barras válido na fatura — a Copel cobra por boleto bancário comum.
    const utility = hits(text, UTILITY);
    if (info?.valid && utility.length) {
      return { ...base, kind: 'boleto', confidence: 'high', reasons: ['fatura de consumo (luz/água) com código de barras', ...utility], barcode: line, amount: info.amount ?? extras.amount, dueDate: info.dueDate ?? extras.dueDate, pixCode: extras.pixCode, pixKey: extras.pixKey, beneficiary: extras.beneficiary, invoiceKey: extras.invoiceKey };
    }
    return { ...base, kind: 'invoice', confidence: h.some((x) => x === 'danfe' || x === 'nfcom') ? 'high' : 'medium', reasons: h, amount: extras.amount ?? info?.amount ?? null, invoiceKey: extras.invoiceKey, beneficiary: extras.beneficiary, dueDate: extras.dueDate ?? info?.dueDate ?? null, barcode: line };
  }
  // holerite: nas contas de salário ele é o documento da despesa (fica no lugar da nota fiscal);
  // o comprovante é a transferência do banco
  h = hits(text, PAYSLIP);
  if (h.length) return { ...base, kind: 'invoice', confidence: 'medium', reasons: h };
  h = hits(text, STRONG_BOLETO);
  if (h.length) return withBoleto('boleto', 'high', h);
  if (findBoletoInText(raw)) return withBoleto('boleto', 'high', ['linha digitável válida']);
  if (extras.pixCode) return { ...withBoleto('boleto', 'high', ['PIX copia e cola válido']) };
  h = hits(text, WEAK_BOLETO);
  if (h.length) return withBoleto('boleto', 'low', h);
  h = hits(text, WEAK_INVOICE);
  if (h.length) return { ...base, kind: 'invoice', confidence: 'low', reasons: h, amount: extras.amount, invoiceKey: extras.invoiceKey };
  h = hits(text, WEAK_PROOF);
  if (h.length) return { ...base, kind: 'payment_proof', confidence: 'medium', reasons: h, amount: extras.amount };
  return base;
}

/**
 * Guia/boleto lido pelo texto, mas sem o PIX copia e cola escrito: o QR Code costuma estar como imagem
 * (DAS, DARF). Lê só os códigos da página e aproveita o PIX (e o código de barras, se o texto não trouxe).
 */
async function withImageCodes(c: Classification, buf: Buffer, mime: string): Promise<Classification> {
  const seen = await scanCodes(buf, mime);
  const pix = seen?.pix ? parsePix(seen.pix) : null;
  const code = !c.barcode && seen?.barcode ? parseBoleto(seen.barcode) : null;
  if (!pix?.crcValid && !code?.valid) return c;
  return {
    ...c,
    reasons: [...c.reasons, pix?.crcValid ? 'QR Code do PIX lido da imagem' : 'código de barras lido da imagem'],
    pixCode: pix?.crcValid ? seen!.pix : c.pixCode, pixKey: pix?.crcValid ? pix.key : c.pixKey,
    barcode: code?.valid ? code.line : c.barcode,
    amount: c.amount ?? (code?.valid ? code.amount : null) ?? pix?.amount ?? null,
    dueDate: c.dueDate ?? (code?.valid ? code.dueDate : null),
  };
}

/**
 * Recibo de cobrança sem código de barras (honorários do escritório de contabilidade): é o documento
 * a pagar, com valor, vencimento e a chave PIX de quem cobra. `text` = linhas na ordem da página.
 */
function fromChargeReceipt(text: string, textLength: number): Classification | null {
  const r = parseChargeReceipt(text);
  if (!r) return null;
  return {
    ...BASE, textLength, kind: 'boleto', confidence: 'medium', reasons: ['recibo de cobrança (honorários/mensalidade)'],
    amount: r.amount, dueDate: r.dueDate, pixKey: r.pixKey, beneficiary: r.issuer,
  };
}

export async function classifyDocument(buf: Buffer, mime: string, filename: string): Promise<Classification> {
  let fromText: Classification = BASE;
  let locked = false; // PDF que só abre com senha (ex.: fatura da Copel): não dá para ler o conteúdo
  if (mime === 'application/pdf') {
    let raw = '';
    try { raw = await pdfToText(buf); } catch (e) {
      locked = (e as Error).name === 'PasswordException';
      if (!locked) console.warn('[classifier] falha ao ler PDF:', (e as Error).message);
    }
    fromText = classifyText(raw);
    if (fromText.kind === 'boleto' && !fromText.pixCode) return withImageCodes(fromText, buf, mime);
    if (fromText.kind !== 'unknown') return fromText;
    // o texto corrido embaralha as colunas desse tipo de recibo: relê pela posição na página
    if (fromText.textLength >= 20) {
      try {
        const receipt = fromChargeReceipt((await pdfToRows(buf, 2)).map((r) => r.join(' ')).join('\n'), fromText.textLength);
        if (receipt) return receipt;
      } catch { /* segue para a leitura da imagem */ }
    }
  }
  // imagem, PDF escaneado ou com letras que não viram texto (guias de DARF/FGTS): tenta ler a imagem
  const seen = await ocrDocument(buf, mime);
  if (seen) {
    const c = classifyText(seen.text);
    const code = seen.barcode ? parseBoleto(seen.barcode) : null;
    const pix = seen.pix ? parsePix(seen.pix) : null;
    // Barras de boleto ou QR do PIX na página = documento para pagar. Isso vale mais que palavras
    // soltas lidas por OCR (o canhoto da conta de água traz "comprovante"); só sinais fortes de
    // comprovante ou de nota fiscal mantêm o tipo — e mesmo assim o código lido é aproveitado.
    if (code?.valid || pix?.crcValid) {
      const kind = c.confidence === 'high' && c.kind !== 'unknown' ? c.kind : 'boleto';
      return {
        ...c, kind, confidence: kind === 'boleto' ? 'high' : c.confidence,
        reasons: [...c.reasons, code?.valid ? 'código de barras lido da imagem' : 'QR Code do PIX lido da imagem'],
        barcode: code?.valid ? code.line : c.barcode,
        amount: (code?.valid ? code.amount : null) ?? pix?.amount ?? c.amount,
        dueDate: (code?.valid ? code.dueDate : null) ?? c.dueDate,
        pixCode: pix?.crcValid ? seen.pix : c.pixCode, pixKey: pix?.crcValid ? pix.key : c.pixKey,
      };
    }
    if (c.kind !== 'unknown') return { ...c, reasons: [...c.reasons, 'lido por OCR'] };
    const receipt = fromChargeReceipt(seen.text, seen.text.length);
    if (receipt) return { ...receipt, reasons: [...receipt.reasons, 'lido por OCR'] };
  }
  const reasons = locked ? ['PDF protegido por senha'] : mime === 'application/pdf' && fromText.textLength < 20 ? ['PDF sem texto (escaneado?)'] : [];
  const f = byFilename(filename);
  return { ...BASE, textLength: fromText.textLength, kind: f.kind, reasons: [...reasons, ...f.reasons] };
}
