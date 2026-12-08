# Changelog

Todas as mudanças relevantes do NoPaper ficam registradas aqui.
Formato baseado em [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/); versões seguem
[SemVer](https://semver.org/lang/pt-BR/): **CORREÇÃO** (1.0.x) só corrige, **MENOR** (1.x.0) traz
novidades compatíveis e **MAIOR** (x.0.0) exige alguma ação na atualização — descrita na própria seção.
Como atualizar: [docs/publicacao-com-traefik.md](docs/publicacao-com-traefik.md#12-atualizar-para-uma-versão-nova).

## [Não lançado]

## [1.41.1] - 2026-12-08

### Corrigido
- Anexar o boleto numa conta já cadastrada: o PIX lido do arquivo (QR Code) aparece no campo PIX da janela. Antes ele ficava vazio e, ao Salvar, o PIX que o sistema tinha acabado de guardar era apagado.
- Guia do FGTS Digital: o vencimento ("Pagar este documento até") passa a ser lido, e o texto "do Empregador" não aparece mais como descrição da conta.

## [1.41.0] - 2026-11-27

### Novo
- Folha → 13º salário: **Juntar parcelas** — a 1ª e a 2ª parcela do mesmo funcionário, no mesmo mês, viram uma conta a pagar só, com a soma e um vencimento. Os recibos continuam separados (importar de novo atualiza a soma) e dá para separar de novo pelo menu da linha.

### Corrigido
- Recibos do 13º no formato "Demonstrativo de Pagamento" em duas metades (proventos à esquerda, descontos à direita, com o tipo "13o Salário Adiantamento" / "13o Salário Integral" ao lado da competência) agora são lidos: parcela, linhas, totais, líquido e FGTS. Antes o NoPaper achava os recibos, mas sem nenhum valor.

## [1.40.0] - 2026-11-27

### Novo
- **13º salário na Folha de pagamento** (chave "Salários | 13º salário" no mês, com números e tabela próprios): cada funcionário e parcela vira um pagamento próprio dentro do mês da folha em que é pago, com vencimento e conta a pagar separados do salário. Funciona com 1ª parcela (prazo 30/11) e 2ª parcela (prazo 20/12) em meses diferentes, com as duas parcelas no mesmo mês ou com parcela única (geralmente em dezembro). O vencimento sugerido é o prazo legal (antecipado para sexta-feira quando cai no fim de semana) e pode ser trocado.
- Importar o 13º pelo PDF do contador (aba "13º salário" do mês da folha, ou botão "Lançar na folha" na área do contador): a parcela é reconhecida pelo recibo, cada recibo é ligado ao funcionário pela matrícula e o valor a pagar pode ser diferente do líquido do recibo (a diferença aparece como "por fora"). Também dá para lançar à mão.
- A conta do 13º fica travada em Contas a pagar (valor e vencimento só mudam pela Folha); 13º pago não muda nem é substituído ao importar de novo. O histórico do funcionário e a lista de meses mostram o 13º.

## [1.39.2] - 2026-11-27

### Corrigido
- Folha → Assinaturas: recibos de 13º que vêm com o título comum ("Recibo de Pagamento de Salário") agora são reconhecidos pelas linhas do recibo e viram documento próprio ("13º Salário – 1ª parcela" / "2ª parcela"). Antes, a 1ª parcela era tratada como o holerite de novembro e a 2ª como o de dezembro, e um substituía o outro na assinatura.
- Importar holerites recusa o PDF do 13º ou de férias, com aviso para usar Assinaturas: ele trocaria as rubricas do holerite do mês. Se o contador enviar o 13º como "Holerites", o NoPaper passa o documento para o tipo 13º sozinho.

## [1.39.1] - 2026-11-27

### Alterado
- Notas fiscais: a coluna da lista voltou a se chamar "Produtos" (a placa continua aparecendo nela).

## [1.39.0] - 2026-11-27

### Novo
- Notas fiscais: cada nota mostra os produtos (nome, quantidade × preço unitário = total; todos os itens ao passar o mouse) e o veículo que o fornecedor escreveu nas informações complementares (placa, modelo e km — ex.: notas de posto de combustível e de autopeças). Placa de transportadora não entra. Funciona nos cartões e na lista, e a busca encontra notas pela placa, pelo modelo ou pelo produto.
- Notas fiscais: ao lançar a conta, a descrição já vem com a placa e o modelo, e as observações com os produtos e o veículo (dá para editar antes de lançar).
- Notas fiscais: botão **Vincular** liga a nota a uma conta a pagar que já estava lançada. O NoPaper sugere as contas parecidas — mesmo valor e vencimento, mesma placa, número da NF, nome do fornecedor ou o que já foi vinculado antes a ele — separadas em "Encontradas" e "Podem ser", e dá para buscar qualquer outra conta. Nada é vinculado sozinho: você marca a conta (ou as parcelas). Uma conta pode receber várias notas (ex.: a conta do mês do posto). Opcional: acrescentar a nota nas observações da conta, vendo antes como fica. Dá para desvincular; a conta não muda.

## [1.38.2] - 2026-11-25

### Alterado
- Notas fiscais: quando a SEFAZ recusa a consulta por excesso (656) e informa que o CNPJ já foi consultado mais adiante na fila, o aviso explica que outro sistema (do contador, de gestão ou de emissão de notas) também consulta as notas recebidas daquele CNPJ.

- Notas fiscais: o intervalo entre consultas caiu de 2 horas para 1 hora (o que a SEFAZ pede, com 5 minutos de folga), inclusive depois de um bloqueio.

### Corrigido
- Notas fiscais: o bloqueio temporário da SEFAZ (consumo indevido) não desliga mais a consulta automática nem aparece como "consulta automática desligada": a tela mostra que a SEFAZ bloqueou e a hora em que a consulta fica liberada, e a consulta automática tenta de novo sozinha no mesmo dia. A consulta seguinte que dá certo tira o aviso.

## [1.38.1] - 2026-11-25

### Corrigido
- Notas fiscais: os avisos sobre o bloqueio da SEFAZ e sobre notas que chegam só como resumo falavam em "sistema da farmácia". Agora citam o sistema de gestão (ERP) da empresa, em qualquer espaço.

## [1.38.0] - 2026-11-25

### Adicionado
- **Notas fiscais da SEFAZ** (menu "Notas fiscais", só em espaço Empresa): as NF-e emitidas contra o CNPJ da empresa chegam sozinhas da SEFAZ, uma vez por dia, no horário escolhido. Cada nota mostra o fornecedor, o valor e as duplicatas. Pelo botão "Lançar contas", as duplicatas viram contas a pagar parceladas, com a categoria e a pasta padrão. Notas canceladas pelo fornecedor ficam marcadas e não podem ser lançadas. Em "Notas a partir de" se escolhe a data de início: as notas emitidas antes dela ficam guardadas, mas fora da lista, e dá para mudar a data depois. As notas podem ser vistas em cartões ou em lista (tabela no computador, linhas compactas no celular), com o total das notas da aba. Também dá para dispensar uma nota, marcá-la como já lançada e baixar o XML.
- Para ligar a consulta, o administrador do espaço envia o **certificado digital A1 (e-CNPJ)** com a senha dele. O arquivo é conferido (senha, validade e CNPJ igual ao do espaço) e guardado cifrado no servidor: nunca volta para a tela e só é aberto na memória, na hora da consulta. Enviar, trocar ou remover o certificado pede a senha da conta e fica registrado na Auditoria. Os administradores recebem um aviso 30 dias antes de o certificado vencer.
- **Proteção contra o bloqueio da SEFAZ**: a consulta acontece no máximo uma vez por dia, com 2 horas de intervalo entre consultas (inclusive pelo botão "Consultar agora"). Se a SEFAZ recusar por excesso de consultas, a consulta automática se desliga sozinha e os administradores recebem um aviso. O NoPaper só lê as notas e não envia manifestação (ciência, confirmação), que continua com o sistema da empresa.
- Permissões novas: "Ver as notas fiscais recebidas (SEFAZ)" e "Configurar a consulta à SEFAZ". Elas não entram sozinhas nos grupos existentes. Lançar as contas de uma nota usa "Cadastrar contas a pagar".

## [1.37.0] - 2026-11-24

### Adicionado
- **Categorias restritas liberadas por grupo**: em Configurações → Grupos, cada grupo ganhou a seção "Categorias restritas", para liberar só as que ele precisa ver (por exemplo, Salário para quem paga os salários), sem abrir as outras (como o pró-labore dos sócios). A permissão "Ver e mexer em categorias restritas" continua abrindo todas. Vale para listas, totais, relatórios, exportação, importação, conciliação bancária e fatura do cartão. Quem não é administrador só libera as categorias que ele mesmo vê e não mexe em grupos que liberam outras. Marcar ou tirar a restrição de uma categoria, configurar a categoria da Folha, o "incluir restritas" dos alertas e as ações de categorias restritas na Auditoria continuam exigindo a permissão geral.

## [1.36.3] - 2026-11-24

### Alterado
- **Folha de pagamento sem a opção "A folha leva o nome do mês…"**: o mês da folha passa a ser sempre o mês em que o salário é pago. A folha de dezembro é paga em dezembro (até o 5º dia útil ou no dia configurado), com os holerites e as vendas de novembro que o contador envia no começo do mês. Quem usava "trabalhado": os meses já abertos não mudam; ao abrir o próximo mês, confira a data de pagamento sugerida para não ficar com duas folhas pagas no mesmo mês.

## [1.36.2] - 2026-11-24

### Corrigido
- **Folha de pagamento abre no mês certo**: com "A folha leva o nome do mês… trabalhado", a tela agora abre na folha que se paga no mês atual (em dezembro, a de novembro, com os holerites que o contador manda no começo do mês e pagamento até o 5º dia útil de dezembro), em vez da folha de dezembro, que só se paga em janeiro. O atalho "ir para o mês atual" segue a mesma regra. Com "do pagamento" nada muda.

## [1.36.1] - 2026-11-24

### Corrigido
- **Depois do login, abre a tela que foi pedida**: quem abre um endereço do NoPaper sem estar logado (por exemplo Contas a pagar, Folha ou Contador, por favorito ou pelo menu de outro sistema em que o NoPaper aparece integrado) volta para essa tela depois de entrar, em vez de cair no Início. Entrar pela tela de login continua abrindo o Início.

## [1.36.0] - 2026-11-23

### Corrigido
- **Telas sem permissão ficam bloqueadas também pelo endereço**: abrir uma tela que não está no menu da pessoa (por link, favorito ou pelo menu de outro sistema em que o NoPaper aparece integrado) mostra "Sem acesso a esta tela" com o botão para o Início, em vez da tela vazia. Vale para Contas a pagar/receber, Cartões, Contas bancárias, Folha, Contador, Relatórios e Importar, com a mesma regra do menu. Os dados já eram recusados pelo servidor.

### Novo
- **Exibição integrada**: o NoPaper avisa a página de fora quais telas a pessoa pode abrir no espaço atual (mensagem `{ source: 'nopaper', type: 'nav', items: [...] }`, a cada login, troca de espaço ou mudança de permissão), para o outro sistema mostrar no menu dele só essas.

## [1.35.0] - 2026-11-23

### Novo
- **Olho para ver a senha**: todo campo de senha do NoPaper (entrar, criar/trocar a senha, senha provisória de contas e membros, senha de arquivo na fatura do cartão, confirmação para remover espaço, SMTP, Telegram e SFTP do backup) tem um botão para mostrar e ocultar o que foi digitado.
- **Recibo de honorários do contador**: o recibo de mensalidade que o escritório de contabilidade envia (sem código de barras, com "Vencimento", "Subtotal/Total" e a chave PIX no cabeçalho) agora é lido. Na área do contador ele já aparece com valor e vencimento, e o "Lançar conta" abre com valor, vencimento, chave PIX e forma de pagamento PIX preenchidos. Vale também ao anexar o recibo direto numa conta nova.

## [1.34.1] - 2026-11-18

### Corrigido
- **Lançar conta pela área do contador**: o valor, o vencimento e o código de barras que aparecem no documento já vêm no formulário assim que ele abre — antes dependiam de uma segunda leitura do arquivo e, às vezes (guia do FGTS), o valor só aparecia depois de abrir a janela de novo.
- Formulário de conta nova: na primeira abertura depois de carregar a página, o que tinha acabado de ser preenchido podia ser apagado quando a lista de categorias chegava.
- Campo de valor: um valor lido do documento aparece mesmo se o cursor já estiver no campo.

## [1.34.0] - 2026-11-18

### Novo
- **Categoria já escolhida ao lançar conta pela área do contador**: guias de impostos (DAS, DARF, FGTS, DAE, guias estaduais) abrem com a categoria de impostos do espaço ("Imposto", "Tributos", "Taxas"…) e os honorários com a de contabilidade/honorários. Se o espaço não tiver uma categoria com esse nome, vale a que foi usada da última vez para o mesmo tipo de documento. Dá para trocar antes de criar a conta.

### Desempenho
- O leitor de PDF é carregado quando o servidor sobe: a primeira leitura de documento depois de uma atualização ou reinício não demora mais cerca de 1,5 s.

## [1.33.0] - 2026-11-18

### Novo
- **Relatório de férias "Férias Vencidas e a Vencer"**: o segundo modelo de relatório de férias do contador também é reconhecido — na área do contador (envio em "Relatórios da folha") e em Folha → Férias → Relatório do contador. Traz admissão, período vencido, dias gozados, saldo e o período que está sendo adquirido de cada funcionário.
- **PIX das guias de impostos**: além do código de barras, o NoPaper lê o QR Code do PIX do DAS, do DARF e de guias estaduais (inclusive escaneadas). Ao lançar a conta, o PIX já vem preenchido.
- **Tipo FGTS** na área do contador (grupo Impostos), para a guia do FGTS Digital; a conta lançada já sai como "FGTS – mês".
- Na área do contador, os documentos mostram as etiquetas "código de barras" e "PIX" quando foram lidos.

### Corrigido
- **Guia do FGTS Digital** (paga só por PIX): o PIX copia e cola não era reconhecido quando o nome do recebedor tinha espaços; agora a guia é lida com PIX, valor e vencimento.
- Vencimento das guias do Simples Nacional e de parcelamentos estaduais ("Pagar este documento até", "Guia válida para pagamento até") passa a ser lido.

## [1.32.0] - 2026-11-17

### Novo
- **Cópia oculta nos alertas por e-mail**: em Configurações → Alertas → E-mail, além dos destinatários, dá para incluir até 20 endereços em cópia oculta — recebem o mesmo e-mail (resumo diário e aviso de documentos do contador) sem que os outros vejam o endereço. Precisa de pelo menos um destinatário principal.

### Corrigido
- **Manuais**: o administrador da plataforma não conseguia abrir pelo botão "Ver" um manual publicado para um público do qual ele não faz parte (ex.: "Contador") — aparecia "Manual não encontrado". Agora ele abre qualquer manual.

### Segurança e desempenho
- **Atualização pela web**: o sistema recusa atualizar quando a pasta do servidor foi clonada de um repositório diferente do configurado em `UPDATE_REPO` (antes só avisava na tela).
- As respostas da API (inclusive PDFs e imagens) passam a sair com uma política de conteúdo que impede a execução de scripts caso um arquivo enviado seja aberto como página.
- **Contas bancárias**: ao escolher a conta de um lançamento na conciliação, só aquela linha é redesenhada.

## [1.31.0] - 2026-11-17

### Novo
- **Manuais pelo "?"**: um botão "?" no alto da tela abre o manual da pessoa dentro do próprio NoPaper, com as opções de baixar e imprimir. Quem administra a plataforma publica os PDFs em **Configurações → Plataforma → Manuais** e escolhe para quem cada um aparece (contador, contas, cartões, folha, administradores…). Quem tem mais de um manual vê a lista; quem não tem nenhum não vê o botão. Arquivos de até 50 MB; trocar o PDF não exige versão nova do sistema.

## [1.30.0] - 2026-11-17

### Corrigido
- **Área do contador — envio de vários arquivos**: o envio com tipos diferentes agora vai de uma vez só: ou entra tudo ou não entra nada (antes, se um arquivo fosse recusado, parte já tinha sido enviada e parte não), e quem confere recebe um aviso só, com todos os documentos.
- **Área do contador — envios acima de 20 MB somados** eram recusados pelo servidor de produção com uma mensagem sem explicação; agora vale só o limite por arquivo (15 MB), que a tela informa e confere antes de enviar. Arquivo vazio também é recusado na hora.
- **Contador com alguma outra permissão** (por exemplo, também no grupo Leitura) ficava com a tela "Contador" vazia, sem o envio e sem os recebidos. Agora ele tem o envio, o histórico e o item "Recebidos" no menu.
- Contador que abria o endereço de outra tela via uma página vazia; agora volta para o Início.
- O contador não recebe mais dados internos de quem confere (conta criada, anotação, quem conferiu) junto com a lista dos próprios envios.
- No espaço Pessoal, o texto de boas-vindas do contador não cita mais holerites.

### Novo
- **Área do contador**: aviso na lista quando o arquivo escolhido já foi enviado antes (mesmo nome e tamanho), aviso quando um PDF enviado como holerite, 13º ou férias não tem recibos reconhecidos, e barra de progresso no envio.

## [1.29.0] - 2026-11-16

### Novo
- **Arquivar ou remover um espaço** (Configurações → Configuração do espaço → "Arquivar ou remover o espaço").
  - **Arquivar** (administradores do espaço): o espaço fica só para consulta, vai para "Arquivados" no fim da lista de
    espaços e para de mandar avisos. Nada é apagado; dá para desarquivar quando quiser.
  - **Remover** (só o dono): mostra antes o que será apagado e pede o nome do espaço, a sua senha e a confirmação de
    que entendeu, e deixa escolher **quando apagar**: em **7 dias** (recomendado: o espaço sai do ar para os membros
    e dá para cancelar até lá — o dono vê uma faixa com a data) ou **agora**. Uma remoção agendada também pode ser
    antecipada com "Apagar agora…", pedindo de novo o nome e a senha. Os administradores recebem aviso por e-mail e
    Telegram no pedido, na véspera e na remoção. Tokens de integração param durante o prazo.
  - **Plataforma → Segurança → Espaços sem dono**: o administrador da plataforma pode remover (com o mesmo prazo e a
    mesma confirmação, em 7 dias ou agora) um espaço cujo dono teve a conta desativada ou removida. Espaço privado, nunca.
  - O registro fica na auditoria da plataforma. Os backups feitos antes da remoção ainda guardam os dados até saírem
    do rodízio.

## [1.28.3] - 2026-11-16

### Corrigido
- **Envio do contador com arquivos de tipos diferentes.** Ao juntar, no mesmo envio, arquivos de tipos diferentes
  (ex.: o holerite e depois o relatório de férias), todos chegavam com o último tipo escolhido. Agora cada arquivo
  guarda o tipo que estava escolhido quando entrou na lista, mostra esse tipo ao lado (dá para trocar ali mesmo) e o
  envio sai separado por tipo. A lista continua visível ao trocar de grupo ou de tipo.

## [1.28.2] - 2026-11-16

### Corrigido
- **Instalador pergunta sempre a pasta dos dados.** Ao rodar de novo, ele usava o `DATA_PATH` do `.env` sem perguntar
  (às vezes o padrão `/storage/nopaper`, que pede root). Agora pergunta toda vez, sugerindo a pasta que o NoPaper
  da máquina já está usando, avisa se a escolhida for outra (os dados não vão junto) e cria a pasta antes de construir,
  com uma mensagem clara se faltar permissão.

## [1.28.1] - 2026-11-16

### Corrigido
- **Instalador mostra sempre como entrar.** Se a primeira tentativa falhasse (por exemplo, porta já em uso) e o
  instalador fosse rodado de novo, o usuário e a senha provisória não apareciam mais. Agora o resumo consulta o banco:
  mostra a senha enquanto ela não foi trocada no primeiro acesso, inclusive quando a subida falha.
- **Instalador confere melhor a porta.** Avisa antes de construir quando a porta está ocupada (por outro programa ou
  container) ou quando o Docker roda sem root e a porta é menor que 1024; se a subida falhar por causa da porta, diz
  para rodar de novo escolhendo outra. Um `.env` novo sobre um banco que já existe é recusado com instruções, em vez de
  subir com senhas que não abrem o banco.

## [1.28.0] - 2026-11-16

### Novo
- **Fatura do cartão em PDF ou planilha.** Em Cartões → Importar fatura, além do OFX agora entram o **PDF** e a
  **planilha (.xlsx ou .csv)** que o app do banco exporta. Não é preciso escolher o banco: o NoPaper acha os
  lançamentos pela forma (data, descrição e valor) e **confere a soma com o total impresso na fatura** — se fecha,
  aparece "Leitura conferida"; se não fecha, mostra a diferença para você revisar antes de importar.
  O resto é igual ao OFX: categorias sugeridas, parcelas futuras, o que já está lançado é reconhecido, dá para desfazer.
- **Arquivo com senha**: PDF e planilha protegidos abrem com as regras de senha do espaço (Configuração do espaço →
  Senhas de PDF) ou com a senha digitada na hora, que pode ser lembrada para as próximas faturas.
- **Fatura com vários cartões** (titular, virtual, adicionais): cada compra guarda o final do cartão e a pessoa.
  Na fatura aparecem o total de cada cartão e um toque filtra os lançamentos dele.

### Para quem instala
- A API ganhou a dependência `officecrypto-tool` (abre planilhas protegidas); a atualização pela interface já a instala.

## [1.27.0] - 2026-11-16

### Novo
- **Rodar o NoPaper local, sem domínio e sem Traefik.** `sh scripts/instalar.sh` pergunta como o sistema vai rodar
  — **Local** (neste computador ou na rede interna, em `http://localhost:8080`) ou **Traefik** (servidor com domínio) —,
  cria o `.env` com senhas geradas na hora, sobe tudo e mostra o endereço e a senha provisória. Rodar de novo troca
  de modo sem mexer nos dados. Com o endereço em `http://` (`APP_URL`), a sessão passa a funcionar sem HTTPS.
  Guia: seção 5c do manual de instalação.

### Corrigido
- **Instalação a partir de uma pasta copiada (sem `git clone`)**: a API não subia quando o arquivo de partida
  perdia a permissão de execução na cópia.
- No modo Traefik, o instalador avisa antes de construir quando a rede do Traefik não existe na máquina.

## [1.26.0] - 2026-11-15

### Novo
- **Área do contador: documentos organizados por grupo.** O contador escolhe primeiro o grupo e depois o tipo:
  - **Folha de pagamento**: Holerites, 13º salário, Férias (recibos e avisos) e Relatórios da folha;
  - **Impostos**: DAS, DARF, DAE, GARE / DARE / GNRE e Outros impostos;
  - **Honorários**: Mensalidade do escritório e Outros honorários;
  - **Outros documentos**: o que não se encaixa nos demais.
  Um relatório de férias enviado em "Relatórios da folha" é reconhecido sozinho e já aparece em Folha → Férias.
  Recibos de 13º e de férias aparecem na janela de Assinaturas da folha, em "Enviados pelo contador".
  "Outros impostos" e "Outros honorários" viram conta a pagar como os demais.

### Melhorado
- **Envio do contador**: os arquivos escolhidos aparecem em destaque, num quadro "N arquivos prontos para enviar",
  com o nome inteiro de cada um, o tamanho e o total.

## [1.25.0] - 2026-11-15

### Novo
- **Controle de férias** (Folha → Férias, só espaço Empresa): mostra, para cada funcionário, quantos dias de
  férias ele tem a tirar e **até quando precisa começar para a empresa não pagar em dobro**, seguindo a CLT
  (arts. 129 a 145).
  - **Cálculo pela lei**: período aquisitivo de 12 meses a partir da admissão, 12 meses seguintes para tirar,
    30 dias de direito (menos com faltas injustificadas), proporcional do período em andamento, e os dias que
    passarem do prazo contados como dobra.
  - **Quem pede atenção primeiro**: a lista vem ordenada pela urgência — prazo estourado, urgente, programar e em
    dia — com os dias que faltam.
  - **Programar férias**: escolha o período, a data e os dias (e os dias vendidos). A janela mostra o último dia, a
    volta ao trabalho, até quando avisar por escrito e até quando pagar, e avisa se algo foge da lei: mais de 3
    períodos, nenhum com 14 dias, período com menos de 5, venda acima de 1/3, início em sexta ou sábado, aviso
    com menos de 30 dias ou dias depois do prazo.
  - **Relatório do contador**: envie o PDF "Períodos Aquisitivos Abertos de Férias" e o NoPaper preenche a
    admissão, os períodos em aberto e os dias já tirados de todos os funcionários de uma vez.
  - **Avisos com antecedência configurável** (padrão: 120, 60 e 30 dias antes do limite): na tela e no resumo
    diário por Telegram e e-mail.
  - **Atualização automática**: quando um recibo de férias é enviado para assinatura, as férias do funcionário são
    registradas sozinhas e ficam marcadas para conferência das datas.
  - **Pela área do contador**: o contador tem o tipo de documento **Relatório de férias**. O que ele envia aparece
    na aba Férias ("O contador enviou um relatório de férias") e na janela do relatório, pronto para conferir e
    aplicar, sem baixar e subir o arquivo de novo; ao aplicar, o documento fica como lançado. Enviar o PDF do
    computador continua funcionando.

## [1.24.0] - 2026-11-15

### Novo
- **Assinatura de holerites: 13º, férias e adiantamento são documentos próprios.** Antes, um recibo de 13º ou de
  férias da mesma competência substituía o holerite do mês que ainda não tinha sido assinado, ou era recusado com
  "já assinou o holerite deste mês". Agora cada tipo de recibo tem o seu link e a sua assinatura; a lista e a
  mensagem do WhatsApp mostram qual é ("13º Salário de dezembro"). Um PDF com mais de um mês também passa a
  separar cada holerite pela própria competência.
- **Integrações**: o token criado por alguém que não participa mais do espaço aparece marcado na lista (ele
  continua funcionando, então vale revisar se ainda deve existir).

### Segurança
- **Conciliação bancária**: duas pessoas (ou duas abas) conciliando ao mesmo tempo não ligam mais a mesma conta a
  dois lançamentos; desfazer uma conciliação ou uma importação no mesmo instante de outra operação também ficou
  protegido.
- **Dois contadores no mesmo espaço**: um envio "para todos" vira um documento para cada contador. Antes, quando
  um marcava como recebido ou removia, o documento mudava ou sumia para o outro.
- **Espaço privado**:
  - não dá para tornar o espaço privado, nem trazer uma conta para ele, enquanto a pessoa estiver com a senha
    provisória (quem definiu essa senha poderia entrar como ela) — basta a pessoa entrar e criar a própria senha;
  - quem administra um espaço privado pode trazer uma conta que já existe informando o e-mail exato (antes a
    tela mandava pedir à plataforma, que não alcança espaços privados);
  - o cartão do espaço privado avisa que os e-mails e mensagens de alerta passam pelo servidor de e-mail e pelo bot
    da plataforma.
- **Aviso de espaço errado nas importações**: só considera o outro espaço se você puder ver aquela área lá (folha,
  contas bancárias ou cartões).
- **Plataforma**: dois administradores rebaixando ou removendo um ao outro no mesmo instante não deixam mais a
  instalação sem administrador.
- **Atualização pela web**: o atualizador recusa instalar uma versão mais antiga que a instalada.

### Corrigido
- **Folha**: gravar as colunas da impressão, as regras de comissão ou ler um relatório de vendas ao mesmo tempo
  podia apagar, sem aviso, a mudança que a outra pessoa tinha acabado de salvar.
- **Cartões**: desfazer a única fatura importada de um cartão faz o cartão esquecer a conta que tinha aprendido
  (antes ficava preso a ela, mesmo se a importação tinha sido no cartão errado); um cartão não aprende a conta que
  já é de outro cartão.
- **Assinatura**:
  - girar o celular não desloca mais o traço no quadro de assinatura (o quadro é limpo e a pessoa assina de novo);
  - uma futura mudança no texto do termo de aceite gera o termo novo para quem assinou o antigo.
- **API pública**: desfazer a criação de uma série (identificadores externos a mais ou repetidos) registra a
  exclusão nos eventos; trocar a identificação externa de uma conta fica na auditoria; uma chamada lenta repetida
  com a mesma `Idempotency-Key` só é refeita depois de 10 minutos (era 1).
- Dica dos botões: "Copiado!" volta a aparecer depois de copiar; leitores de tela leem a dica.

### Melhorado
- Importar planilha: a prévia de planilhas grandes é montada conforme você rola.

## [1.23.4] - 2026-11-14

### Segurança
Resultado de uma revisão completa (todas as rotas testadas com vários usuários e espaços, mais leitura do código
por área). Nenhum acesso indevido entre espaços foi encontrado; os pontos abaixo foram corrigidos.
- **Leitor de documentos**: um PDF montado de propósito conseguia prender o servidor por minutos, para todos os
  espaços. A leitura ganhou limites de tamanho e de tempo.
- **OCR e importação de planilha**: imagem com dimensões gigantes, fila de leitura sem limite e planilha
  compactada que ocupa vários GB ao abrir passam a ser recusadas antes de consumir a memória.
- **API pública**:
  - o limite de chamadas vale por token no total (antes cada endereço da API tinha uma cota própria) e chamadas com
    tokens inválidos são contadas pelo endereço IP;
  - um endereço montado de forma maliciosa não alcança mais rotas internas fora da lista da API;
  - criar conta com um `externalId` que já existe em conta de outro tipo responde 409, sem devolver a conta.
- **Webhooks**: um destino lento ou que nunca termina de responder não segura mais as entregas dos outros espaços
  (prazo total por envio e tempo máximo por webhook a cada rodada).
- **Assinatura de holerites**:
  - a assinatura vale só para o arquivo que a pessoa abriu — se a empresa reenviar o holerite, o link pede o CPF de
    novo e mostra o arquivo novo;
  - reenviar e cancelar não mexem mais em documento que acabou de ser assinado;
  - o holerite só vai para o link do funcionário se o CPF do PDF for o dele (ou, sem CPF no PDF, se o primeiro
    nome for o mesmo): matrícula repetida não entrega o holerite à pessoa errada.
- **Espaço privado**: quem é administrador da plataforma e membro comum de um espaço privado não lê mais a auditoria
  dele pela Plataforma; a cota de armazenamento de um espaço privado só é alterada por quem o administra; o nome
  de um espaço privado não aparece mais na auditoria da plataforma.
- **Alertas**: o código para ligar o Telegram só é mostrado a quem pode receber o resumo.
- **Permissões**: quem só pode *cadastrar* contas não troca mais um boleto ou nota já anexado; quem só pode *editar*
  não apaga, ao mudar ou parar uma repetição, ocorrências que têm anexos; a categoria dos salários da folha não
  pode deixar de ser restrita pela tela de categorias; a lista de pessoas da Auditoria respeita as áreas e as
  categorias restritas de quem consulta.
- Outros: exportação da Auditoria em CSV protegida contra fórmulas; o link de assinatura não fica mais no registro
  de acessos do servidor web; no modo integrado, o NoPaper informa ao outro sistema só a tela aberta (sem a busca
  digitada); a aba do WhatsApp aberta pela Assinatura não tem acesso à aba do NoPaper.

### Corrigido
- Mudar a repetição de uma conta podia apagar os arquivos dos anexos mesmo quando a mudança falhava.
- Data que não existe (30/02) e valor grande demais agora dão aviso em vez de "erro interno".
- Pagar uma conta que já está paga (clique duplo ou chamada repetida pela API) não troca mais a data do pagamento.
- Apagar uma categoria usada pela fatura de um cartão dava "erro interno"; agora explica o motivo.
- Campo de busca das contas: continuar digitando depois de uma pausa não perde mais as últimas letras.
- Durante uma atualização, uma página de erro podia ficar guardada como tela offline do aplicativo instalado.
- Visualizador de arquivos: abrir um anexo e logo outro não mostra mais o primeiro com o título do segundo.
- "Contas a pagar/receber" aparecia em alguns textos de Cartões e Contas bancárias no espaço Pessoal.
- Atualização pela web: dois pedidos quase simultâneos não iniciam mais duas atualizações.

### Melhorado
- **Contador**: a lista de documentos é montada conforme você rola; com milhares de documentos a tela travava por
  alguns segundos ao abrir.
- Listas de contas: marcar uma conta volta a redesenhar só a linha marcada.

## [1.23.3] - 2026-11-14

### Melhorado
- **Preparado para meses com centenas de contas** (teste de carga com 450 contas por mês durante dois anos e um
  mês com 3.000):
  - **Listas de contas**: a tela mostra as primeiras 60 e vai completando sozinha conforme você rola. Abrir um
    mês com 450 contas ficou quase 3 vezes mais rápido, e um mês com 3.000 abre no mesmo tempo. Totais, seleção
    de pendentes, ordenação e busca continuam valendo para a lista inteira.
  - **Contas bancárias (conciliação)**: abrir um mês com centenas de lançamentos travava a tela por alguns
    segundos, e cada clique repetia a espera. A comparação entre lançamentos e contas ficou cerca de 7 vezes mais
    rápida e a lista também é completada conforme você rola.
  - **Início**: busca só as primeiras contas em atraso e a vencer, em vez de baixar a lista inteira.

## [1.23.2] - 2026-11-13

### Melhorado
- **Listas de contas mais rápidas** (Contas a pagar e a receber, Despesas e Receitas): em meses com muitas contas a
  tela ficava pesada. Agora:
  - digitar na busca não redesenha mais a página a cada tecla (a resposta por tecla ficou mais de 10 vezes mais
    rápida);
  - só o formato que está na tela é montado — tabela no computador, cartões no celular e tablet — em vez dos dois;
  - marcar uma conta, pagar ou trocar um filtro redesenha só as linhas que mudaram;
  - as dicas que aparecem ao passar o mouse nos botões ficaram bem mais leves, em todo o sistema.
  Abrir um mês cheio ficou cerca de duas vezes mais rápido.

## [1.23.1] - 2026-11-13

### Corrigido
- **Senhas de PDF valem também para os anexos já guardados**: as regras só eram tentadas na hora de anexar, então
  um PDF protegido que entrou antes de a regra existir (por exemplo, o histórico trazido de outro sistema)
  continuava pedindo senha ao abrir. Agora, ao criar uma regra, o NoPaper passa por todos os anexos de contas do
  espaço e tira a senha dos que ela abre; o botão **Aplicar aos anexos já guardados** (Configuração do espaço →
  Senhas de PDF) refaz essa passada quando quiser e diz quantos abriram e quantos continuam protegidos.

## [1.23.0] - 2026-11-13

### Novo
- **Limite de chamadas por token** (Configurações → Integrações → janela do token → Chamadas por minuto): cada
  token de integração pode ter o próprio limite, de 60 a 3.000 chamadas por minuto. Em branco vale o padrão de
  300. Serve para uma carga grande, como uma migração: aumente no token usado, rode a carga e volte ao padrão
  (ou apague o token). A mudança vale em até meio minuto e fica registrada na auditoria; os cabeçalhos
  `x-ratelimit-limit` e `x-ratelimit-remaining` de cada resposta mostram o limite em vigor.

### Corrigido
- API pública: as gravações (criar, editar, dar baixa, anexar) contavam também no limite geral de 600 chamadas
  por minuto por endereço IP, além do limite do token. Agora contam só no limite do token.

## [1.22.0] - 2026-11-13

### Novo
- **Aviso de espaço errado nas importações**: quem participa de mais de um espaço pode abrir um e enviar o
  arquivo de outro. Agora o NoPaper confere o arquivo antes de importar e, se ele não for do espaço aberto,
  mostra um aviso em destaque com o que achou no arquivo, o botão para ir ao espaço certo e a opção de continuar
  só depois de marcar que conferiu. Vale para:
  - **Holerites** (Importar holerites e Assinaturas): compara o CNPJ impresso no holerite com o CNPJ do espaço
    (matriz e filial contam como a mesma empresa); sem CNPJ para comparar, olha os funcionários.
  - **Extrato bancário (OFX)**: avisa quando a conta do arquivo está cadastrada em outro espaço seu.
  - **Fatura do cartão (OFX)**: o cartão guarda a conta da primeira fatura importada; nas seguintes, a tela
    escolhe o cartão certo sozinha e avisa se a fatura for de outro cartão ou de outro espaço.
  O nome do outro espaço só aparece para quem é membro dele; para os demais, o aviso diz apenas que o arquivo
  não é deste espaço. Para o aviso dos holerites funcionar, preencha o CNPJ em Configuração do espaço.
- **Espaço privado** (Configuração do espaço → Espaço privado): uma chave que só o dono do espaço liga. Com ela,
  os administradores da plataforma que não administram aquele espaço deixam de alcançá-lo: não conseguem
  incluir nem tirar membros, não definem senha provisória nem removem a conta de quem participa dele, e não
  veem o nome do espaço nem a auditoria dele nas telas da Plataforma (aparece só "Espaço privado"). Serve para
  quando há mais de um administrador da plataforma e cada um tem o seu espaço pessoal, ou uma empresa que os
  outros não devem ver. Atenção a dois limites, escritos também na tela: quem participa de um espaço privado
  só troca a própria senha (esqueceu → só quem tem acesso ao servidor redefine), e o backup da instalação
  continua levando os dados de todos os espaços — quem baixa o backup ou acessa o servidor alcança esses dados.

### Corrigido
- **Extrato OFX não reconhecia a conta** quando a agência estava cadastrada sem o dígito e o arquivo do banco
  trazia com ele (ou o contrário): a importação oferecia criar outra conta. Agora é reconhecida como a mesma.

## [1.21.4] - 2026-11-13

### Mudou
- **Marcas do menu lateral**: a logo do NoPaper ficou maior (44 px) e a do espaço voltou a ser menor que ela
  (36 px com o menu aberto, 28 px recolhido) — a marca do NoPaper é sempre a maior do menu.

## [1.21.3] - 2026-11-13

### Corrigido
- **Folha de pagamento no celular**: nomes compridos de funcionários (nome completo, em maiúsculas) eram cortados
  com "…" na lista do mês, na aba Funcionários e na janela de Assinaturas. Agora o nome quebra em duas linhas.

### Mudou
- **Logo do espaço maior no menu lateral**: passou de 32 para 44 px no seletor de espaço (com o menu aberto).
- **Configuração do espaço**: o item "Dados do espaço" do menu das Configurações passou a se chamar
  "Configuração do espaço", já que a página reúne também senhas de PDF e exibição integrada. O endereço da
  página não mudou.

## [1.21.2] - 2026-11-13

### Mudou
- **Exibição integrada**: o cartão "Dentro de outros sistemas" (Configurações → Dados do espaço) passou a se
  chamar "Exibição integrada" e ocupa a largura toda da página, como os demais. A chave agora é "Habilitar este
  espaço na exibição integrada"; o que ela faz não mudou.

## [1.21.1] - 2026-11-13

### Corrigido
- **Modo embutido sem espaço liberado**: a tela "Nenhum espaço disponível aqui" agora tem o botão "Abrir o NoPaper
  em outra aba", que leva direto aos dados do espaço fora do outro sistema, para ligar a chave. Antes não havia
  como sair dessa tela.

## [1.21.0] - 2026-11-13

### Novo
- **Quais espaços aparecem dentro de outro sistema**: em Configurações → Dados do espaço há agora o cartão
  "Dentro de outros sistemas", com a chave "Mostrar este espaço quando o NoPaper estiver dentro de outro
  sistema". No modo embutido só aparecem os espaços com a chave ligada; os demais continuam disponíveis para
  quem abre o NoPaper direto. O cartão só existe em instalações com `EMBED_ALLOWED_ORIGINS` preenchido.

### Mudou
- **Atenção ao atualizar, se você usa o modo embutido**: a chave vem desligada em todos os espaços. Depois de
  atualizar, abra o NoPaper direto e ligue-a nos espaços que devem aparecer no outro sistema; até lá, o modo
  embutido mostra "Nenhum espaço disponível aqui".

## [1.20.0] - 2026-11-13

### Novo
- **NoPaper dentro de outro sistema (modo embutido)**: quando o NoPaper é aberto em um quadro (iframe) de outro
  sistema, ou com `?embed=1` no endereço, ele esconde o menu lateral e o cabeçalho e mostra só a tela, com uma
  faixa fina para trocar de espaço, buscar, mudar o tema e sair. O modo se mantém ao navegar, ao recarregar e
  depois do login, e o NoPaper avisa a página de fora a cada troca de tela, para o menu de lá acompanhar.
- **Quem pode embutir**: nova variável `EMBED_ALLOWED_ORIGINS` no `.env` do servidor, com os sites autorizados a
  exibir o NoPaper em quadro (ex.: `https://sistema.exemplo.com`). Vazia, nada muda: nenhum outro site consegue
  embutir. Cada pessoa continua entrando com a própria conta; para o login funcionar dentro do quadro, o NoPaper
  e o outro sistema precisam estar no mesmo domínio registrado.
- **Segundo endereço** (`APP_EXTRA_DOMAIN` no `.env`): o mesmo NoPaper pode responder em mais um domínio, com
  certificado emitido pelo Traefik. Passo a passo no manual de publicação, seção 11a.

## [1.19.0] - 2026-11-13

### Novo
- **Integrações (API pública)**: em Configurações → Espaço → Integrações dá para criar tokens para outros
  sistemas acessarem o espaço pela API `/api/v1`. Cada token tem nome, as permissões que você marcar (as mesmas
  dos grupos; modelos "Só leitura" e "Leitura e escrita"), validade opcional e lista opcional de endereços IP
  aceitos. O token aparece uma única vez, na criação; a tela mostra o último uso e permite revogar na hora.
  Membros, grupos, dados do espaço, alertas e os próprios tokens ficam fora do alcance de qualquer token.
- **API v1 — leitura de contas**: espaço e permissões do token (`/space`), contas a pagar e a receber com filtros
  e paginação (`/bills`), totais do mês (`/bills/summary`), anexos por link assinado, categorias e pastas.
  Categorias restritas só aparecem para tokens com essa permissão. Limite de 300 chamadas por minuto por token.
  A descrição completa fica em `/api/v1/openapi.json`.
- **API v1 — gravação de contas**: criar conta ou série inteira (mensal, parcelada, sem fim…), alterar, dar baixa e
  reverter, apagar (só a conta, as seguintes ou a série), anexar e remover boleto, nota e comprovante, ler um
  documento sem guardar, e criar, alterar e apagar categorias e pastas. As regras são as mesmas da tela, e tudo
  fica na auditoria como "Integração <nome do token>". Cada conta pode levar o identificador do sistema de origem
  (`externalId`): repetir a criação devolve a conta que já existe em vez de duplicar. Os POST aceitam
  `Idempotency-Key`.
- **API v1 — demais áreas**: cartões (cartões, compras, faturas, categorias de gasto, fatura em OFX), contas
  bancárias (contas, extrato OFX, conciliação), folha de pagamento (funcionários, rubricas, meses, lançamentos,
  holerites em PDF, comissões), assinatura de holerites (enviar, acompanhar, baixar o assinado, termos), área do
  contador (recebidos, enviados, conferir), relatório anual, planilha de contas e auditoria. Usam as mesmas regras
  e os mesmos formatos da tela.
- **Fila de eventos** (`/api/v1/events`): outro sistema consulta o que mudou no espaço desde a última leitura
  (conta criada, paga, apagada, compra no cartão, holerite assinado, documento do contador…), sem precisar reler
  tudo. Serve para sistemas em rede interna, que não recebem chamadas de fora.
- **Webhooks**: cada token pode ter um endereço que o NoPaper avisa a cada mudança, com assinatura para conferir
  a origem, escolha dos tipos de evento, envio de teste, novas tentativas quando o destino falha e pausa depois
  de 24 h de falhas. Por segurança o endereço precisa ser https e da internet; para um destino na sua rede
  interna, ligue `WEBHOOK_ALLOW_PRIVATE=1` no `.env` do servidor.
- Permissão nova **Gerenciar integrações** (administradores do espaço já têm).

## [1.18.0] - 2026-11-13

### Novo
- **Dados da empresa nos documentos**: o termo de aceite e o comprovante de assinatura dos holerites agora têm
  um cabeçalho com a logo, a razão social, CNPJ e inscrições, endereço e contato da empresa. As impressões da
  folha de pagamento e dos relatórios ganharam a mesma identificação no alto da página. Sai o que estiver
  preenchido em Configurações → Dados do espaço (perfil Empresa). Documentos já assinados não mudam.

### Melhorado
- **Fatura de luz e de água vai direto como boleto**: a fatura que é nota fiscal e boleto no mesmo papel
  (Copel, Sanepar) passa a ser reconhecida como boleto, já com o código de barras, o valor e o vencimento.

### Corrigido
- Em algumas notas fiscais o sistema "achava" um código de barras de concessionária que não existia; agora o
  dígito verificador geral do código também é conferido.

## [1.17.1] - 2026-11-13

### Corrigido
- **Exportar o ano inteiro em ZIP**: o servidor carregava todos os anexos na memória antes de enviar; numa
  exportação grande isso podia derrubar a API. Agora os arquivos são lidos do disco um por vez. O download
  também passou a renovar a sessão sozinho se o acesso vencer no meio do caminho.

## [1.17.0] - 2026-11-13

### Novo
- **Código do boleto no e-mail de alertas**: cada conta com boleto vai com a linha digitável no próprio e-mail,
  e o link "Copiar pelo NoPaper" abre o sistema já com o código de barras na tela (para copiar ou ler com a
  câmera do banco). Conta com PIX ganha o link para abrir o QR Code.
- **E-mail de alertas mais completo**: cada conta mostra a categoria, a pessoa relacionada e os anexos que já
  tem (boleto, nota fiscal), e cada bloco traz a quantidade de contas e o total. O e-mail agora lista todas
  as contas (antes cortava em 30 por seção, sem avisar).
- **Alertas "nos próximos dias"**: além de avisar em dias escolhidos (no dia, 3 dias antes…), dá para receber
  todo dia tudo o que vence hoje e nos próximos 1 a 30 dias.
- **Alertas só de algumas categorias**: em cada tipo de conta, escolha quais categorias entram no resumo
  (o padrão continua sendo todas).
- **Horário do alerta com minutos**: o envio pode ser marcado de 5 em 5 minutos (ex.: 07:45).
- **Minhas cores**: o botão "Cores" na lista de contas deixa cada pessoa trocar a cor com que vê cada
  categoria, sem mudar a cor para os outros. Vale em qualquer aparelho em que ela entrar.
- **Leitura de documentos escaneados e fotos**: boletos, notas e comprovantes que chegam como imagem (PDF
  escaneado, foto, print) agora são lidos por OCR, e o código de barras do boleto e o QR Code do PIX são lidos
  direto da imagem — a conta já vem com o código, o valor e o vencimento preenchidos. Vale também para guias
  de INSS (DARF) e FGTS, cujo texto não era legível.
- **Senhas de PDF**: faturas que chegam em PDF protegido (a Copel usa os 4 primeiros dígitos do CPF/CNPJ) agora
  são abertas sozinhas ao anexar. Em Configurações → Dados do espaço → **Senhas de PDF**, crie regras: os
  primeiros ou últimos dígitos (ou todos) do CPF/CNPJ do espaço, de outro CPF/CNPJ (conta em nome de outra
  pessoa) ou uma senha fixa. O NoPaper tenta cada regra, lê o documento e guarda a cópia sem senha — ela abre
  no visualizador, imprime e entra no ZIP sem pedir nada. Se nenhuma regra abrir, a tela de nova conta pede a
  senha e pode guardá-la para as próximas.
- **Imprimir anexo em imagem**: o botão Imprimir do visualizador agora aparece também para fotos e imagens,
  não só para PDF.

### Melhorado
- **Holerites** anexados às contas de salário são reconhecidos e vão para o lugar da nota fiscal.
- **Faturas de serviço** sem as palavras "nota fiscal" (com "Fatura de Serviço" e duplicata) são reconhecidas.

### Corrigido
- Boletos entregues como dois arquivos colados (o segundo protegido por senha) não eram lidos.
- Em notas e relatórios cheios de números, o sistema às vezes "achava" uma linha digitável que não existia e
  a gravava como código de barras da conta.

### Para quem instala
- A imagem da API passou a incluir os programas de leitura de imagens (`poppler-utils`, `tesseract-ocr` com
  português, `zbar`, `imagemagick` e `qpdf`). A atualização pela web reconstrói a imagem; a primeira demora um pouco
  mais. Sem esses programas o sistema funciona como antes, só sem ler documentos escaneados nem abrir PDFs com senha.

## [1.16.0] - 2026-11-13

### Novo
- **Logo do espaço**: em Configurações → Dados do espaço dá para enviar a logo (PNG, JPG, WebP ou SVG — clicando
  ou arrastando a imagem). Ela aparece no menu lateral e na lista de espaços, no lugar da inicial do nome; sem
  logo, a inicial continua. A imagem é reduzida automaticamente e pode ser trocada ou removida a qualquer hora.

- **Dados cadastrais da empresa**: espaços do perfil Empresa ganharam inscrição estadual e municipal, telefone,
  WhatsApp, e-mail, site e endereço completo (CEP, rua, número, complemento, bairro, cidade e UF). Espaços do
  perfil Pessoal continuam só com o essencial.

### Melhorado
- **Dados do espaço reorganizado em cartões**: a tela agora é dividida em blocos lado a lado (dados do espaço,
  documentos, contato e endereço), com cada campo no tamanho do que vai nele, aviso de alterações não salvas e
  botão para desfazer.
- **Fuso horário mais simples e correto**: no lugar da lista longa de cidades, os 4 fusos oficiais do Brasil
  (Brasília, Amazonas, Acre e Fernando de Noronha), com a hora atual do fuso escolhido para conferir.

## [1.15.1] - 2026-11-13

### Melhorado
- **Despesas e Receitas no espaço Pessoal**: em espaços do perfil Pessoal, "Contas a pagar" passa a se
  chamar **Despesas** e "Contas a receber", **Receitas** — no menu, nos títulos, nos relatórios, na
  importação, nos alertas e nas permissões. Em espaços do perfil Empresa os nomes continuam os mesmos.
- **A lista de contas abre em "Pendentes"**: ao entrar em Contas a pagar ou a receber, aparece primeiro o
  que ainda falta pagar ou receber no mês. "Todas", "Vencidas" e "Pagas" continuam a um clique.

## [1.15.0] - 2026-11-12

### Melhorado
- **Cadastro de funcionários reorganizado**: a janela ficou dividida em blocos (dados da pessoa, na empresa,
  para pagar o salário) e cada campo tem um tamanho de acordo com o que vai nele — código de vendedor e
  matrícula do holerite, por exemplo, ficaram pequenos, lado a lado com as datas.
- **Chave PIX com o tipo reconhecido**: ao digitar, o fim do campo mostra se a chave é CPF, CNPJ, celular,
  e-mail ou aleatória (ou avisa quando não parece uma chave completa). Com o campo vazio, os botões
  "Usar o CPF" e "Usar o celular" aproveitam o que já está no cadastro.
- **Banco, agência e conta em campos separados** no funcionário, com o banco escolhido da lista (nome e
  código, como em Contas bancárias) e o tipo de conta. O que estava anotado no campo antigo continua à
  vista, com o botão "Passar para os campos" — é só conferir e salvar.
- **Calendário com escolha de ano**: em qualquer campo de data, clique no ano para abrir uma grade de anos
  (e no mês para a de meses). Uma admissão de 2015 agora se escolhe em quatro cliques.

## [1.14.0] - 2026-11-11

### Novo
- **QR Code do PIX e código de barras do boleto na tela**: nas contas com PIX ou boleto, ao lado do botão de
  copiar, há um botão que abre o código grande para ler com a câmera do app do banco — sem digitar nada.
  Com chave PIX (CPF, CNPJ, e-mail, celular ou aleatória) o QR Code já leva o valor da conta (dá para
  desligar e digitar o valor no banco); com PIX copia e cola, mostra o próprio código. O boleto aparece em
  barras, com a linha digitável logo abaixo. Está na lista de contas e na janela da conta.

### Corrigido
- A primeira conta aberta para editar depois de carregar a página vinha com os campos em branco.

## [1.13.3] - 2026-11-11

### Melhorado
- **Holerites do contador direto na folha**: quando o contador envia o PDF dos holerites pelo NoPaper, não é
  mais preciso baixar o arquivo e subir de novo. As janelas **Importar holerites** e **Assinaturas** da
  folha mostram a lista "Enviados pelo contador" (o do mês da folha aparece primeiro, marcado "desta
  folha"): um clique usa aquele arquivo para lançar os valores ou para enviar aos funcionários assinarem.
  Escolher um arquivo do computador continua disponível.
- **Tipo "Termos" nos envios ao contador**: os termos de aceite assinados pelos funcionários chegam ao contador
  como **Termos** (antes caíam em "Outro documento"), e o tipo também pode ser escolhido ao enviar um
  arquivo: Notas fiscais | Termos | Outro. Os termos já enviados foram reclassificados.

## [1.13.2] - 2026-11-11

### Novo
- **Cota de armazenamento por espaço** (Configurações → Plataforma → Segurança): a tela mostra quanto cada
  espaço usa de arquivos (anexos de contas, documentos do contador, holerites) e o limite dele — 5 GB por
  padrão, ajustável por espaço. Perto do limite o envio avisa; ao atingir, o espaço não envia arquivos
  novos até apagar algo ou ter o limite aumentado.

### Segurança
- Os envios do contador passam a ser gravados direto no disco, sem ocupar a memória do servidor.
- Um PDF montado de propósito não consegue mais prender a leitura de holerites e do relatório de vendas.
- Importações têm tetos: fatura OFX com até 1.000 lançamentos e 3.000 parcelas futuras por vez; planilha
  da folha com até 240 meses e 10 mil lançamentos por vez.
- O link de assinatura de holerites e as chaves de arquivo não ficam mais gravados nos registros de acesso
  do servidor.
- A página não aceita mais scripts embutidos (política de conteúdo do navegador mais rígida).
- O nome de uma categoria restrita não é mais confirmado a quem não a vê; a contagem de contas de cada
  pasta não inclui as de categoria restrita para quem não as vê; desfazer a conciliação de uma conta que
  virou recorrente é bloqueado com a orientação do que fazer.
- Manual de publicação: notas sobre o IP real do visitante atrás de outro proxy e sobre o alcance do
  administrador da plataforma.

## [1.13.1] - 2026-11-11

### Segurança
Revisão completa de segurança do sistema. Não havia acesso a dados de outro espaço; as correções fecham
vazamentos dentro do próprio espaço e pontos fracos contra ataques.
- **Alertas**: só quem pode ver as contas que entram no resumo (e as categorias restritas, se incluídas)
  escolhe quem recebe os alertas. Antes, a permissão de configurar alertas bastava para receber tudo.
- **Auditoria**: cada pessoa vê só os registros das áreas a que tem acesso (contas a pagar, a receber,
  cartões, bancos, folha, contador, membros…); o administrador do espaço continua vendo tudo. Registros
  que envolvem contas de categoria restrita ficam ocultos para quem não vê restritas também em bancos e
  importações.
- **Salários**: a categoria das contas de salário da folha passa a ser **restrita** — só aparece em Contas a
  pagar para quem tem "Ver categorias restritas" (dê essa permissão a quem paga os salários). As
  observações dessas contas não trazem mais a divisão do valor.
- **Séries de contas**: quem não vê categorias restritas não lê nem altera, pela série, as parcelas que
  estão em categoria restrita.
- **Importação de planilhas**: a conferência, a lista e o desfazer respeitam as categorias restritas;
  importar contas já pagas exige a permissão de dar baixa.
- **Cartões**: lançamentos de uma fatura já paga não podem mais ser criados, apagados, movidos ou ter o
  valor alterado (reverta o pagamento em Contas a pagar antes); a conta da fatura só aparece na tela do
  cartão para quem pode vê-la em Contas a pagar.
- **Grupos e membros**: quem não é administrador não altera grupos nem membros que têm permissões que ele
  próprio não tem, e só associa contas já existentes de pessoas com quem divide algum espaço.
- **Login**: a resposta não revela mais se um usuário existe; o bloqueio por senhas erradas passou a valer
  por conta e endereço (5 erros), com limites gerais por endereço e por conta — alguém de fora não consegue
  mais travar o login de outra pessoa com poucas tentativas. A confirmação da senha atual (trocar e-mail ou
  senha) entra na mesma contagem.
- **Sessão**: um token de sessão copiado do navegador é detectado quando o dono volta a usar o sistema, e a
  sessão é encerrada.
- **Assinatura de holerites**: tentativas de CPF feitas ao mesmo tempo contam uma a uma; a imagem da
  assinatura tem limite de tamanho.
- **Arquivos**: um extrato ou fatura OFX montado de propósito não consegue mais travar o sistema; planilhas
  CSV exportadas não executam fórmulas escondidas em descrições; fuso horário do espaço é validado (um valor
  inválido interrompia os alertas de todos os espaços).
- **Mais de um contador no mesmo espaço**: ao enviar arquivos (ou holerites assinados) ao contador, escolha
  para qual deles vai ou "Todos os contadores". Cada contador só vê e baixa o que foi enviado a ele ou a
  todos. Envios antigos continuam visíveis a todos os contadores do espaço.
- Outros: o andamento da restauração não mostra mais mensagens internas de erro a quem não é administrador
  da plataforma; a análise automática de documentos exige permissão de contas; conciliações simultâneas do
  mesmo lançamento são bloqueadas.

## [1.13.0] - 2026-11-11

### Novo
- **Assinatura digital do holerite** (Folha → mês → **Assinaturas**; espaços Empresa): envie o PDF dos
  holerites do contador e o sistema separa o de cada funcionário e cria um link pessoal para cada um. Mande
  o link pelo WhatsApp (botão pronto) ou copie. O funcionário abre no celular, informa o CPF, confere o
  holerite e assina com o dedo. A assinatura e a data entram no próprio campo do holerite (nas duas vias) e
  o documento ganha uma página de comprovante (nome, CPF, data e hora, aparelho, código do documento); depois
  disso não pode mais ser alterado. O funcionário baixa a via dele pelo mesmo link; a via da empresa fica
  na folha e pode ser enviada ao contador com um clique. A janela mostra quem já assinou, quem abriu e quem
  falta. Cinco CPFs errados bloqueiam o link por 15 minutos. Precisa do CPF e da matrícula do holerite no
  cadastro do funcionário.
- **Termo de aceite de assinatura eletrônica**: antes do primeiro holerite, cada funcionário assina, uma vez,
  um termo em que concorda em receber e assinar os holerites eletronicamente. É um documento próprio, com a
  razão social e o CNPJ da empresa e o nome e o CPF do funcionário, assinado do mesmo jeito (link, CPF,
  assinatura com o dedo), com comprovante e envio ao contador. Ele é criado junto com o primeiro holerite —
  se o funcionário abrir o link do holerite antes, o sistema leva ao termo e depois volta — ou pelo botão
  **Gerar para quem falta**.
- **Razão social** em Configurações → Espaço → Dados do espaço (espaços Empresa): o nome que já existia passa
  a ser o **nome fantasia**; a razão social é a que vai nos documentos (termo de aceite e comprovantes).
  Para enviar holerites para assinatura é preciso preencher a razão social e o CNPJ.

## [1.12.0] - 2026-11-11

### Novo
- **Logo nova**: a folha de papel se desfazendo em pixels — o papel virando dado. Aparece no menu, no login,
  na aba do navegador e no ícone do app (no iPhone, para trocar o ícone da tela de início, remova o app e
  adicione de novo pelo Safari).
- **Logo em movimento nas esperas**: os quadradinhos saem da folha e formam um anel girando em volta da logo
  ao abrir o sistema, no backup, na restauração, na atualização e no envio de documentos do contador; no
  envio de arquivos grandes ao contador o anel vai se completando conforme o arquivo sobe. O “carregando”
  pequeno dos botões e das listas também virou um anel de quadradinhos.

### Melhorado
- **Opção escolhida bem mais visível** nos seletores de opções lado a lado (ex.: Todas | Pendentes | Vencidas
  | Pagas; Novos | Lançados | Dispensados | Todos; “do pagamento” × “trabalhado” na folha): a opção marcada
  agora fica preenchida em violeta, nos temas claro e escuro, em todas as telas.
- **Configurações**: a seção aberta fica destacada em violeta no menu lateral.
- **Recolher menu**: o botão saiu do rodapé do menu lateral e virou um ícone na borda do menu com a página,
  na altura da logo (o atalho Ctrl+B continua valendo).

## [1.11.0] - 2026-11-10

### Novo
- **Enviar arquivos para o contador** (menu Contador → **Enviados ao contador**): solte as notas fiscais (ou
  outro arquivo), diga o mês e, se quiser, uma observação — e pronto. Além de PDF e imagem, aceita XML e
  arquivos compactados (ZIP, RAR, 7z), de até 200 MB cada, com barra de progresso no envio; esses não abrem
  na tela, o contador baixa. A lista mostra o que já foi enviado e
  quando o contador recebeu. Usa a permissão nova “Enviar documentos para o contador” (administradores já
  têm).
- **Recebidos** (no menu do contador): o que o espaço mandou para ele, com selo de quantos ainda não viu.
  Abrir ou baixar um arquivo já marca como recebido e avisa o espaço; dá para marcar todos de uma vez,
  buscar e filtrar por mês.
- Cada lado tira o arquivo só da própria lista: o registro de quem enviou continua, como nos documentos do
  contador.

### Alterado
- Quem confere os documentos do contador não vê mais a tela de envio do contador (por tipo de guia): no
  lugar, o botão **Enviar ao contador** leva ao envio simples de notas fiscais.

## [1.10.0] - 2026-11-10

### Novo
- **Área do contador** (menu **Contador**): o contador entra no NoPaper como membro do espaço, no grupo
  **Contador** (criado em todos os espaços), e só enxerga essa tela. Por ela envia os PDFs do mês, vários
  de uma vez, escolhendo o tipo — **Holerites**, **Mensalidade do escritório**, **DAS**, **DARF**, **DAE**,
  **GARE / DARE / GNRE** ou **Outro documento** —, o mês de referência e uma observação, e acompanha se
  cada envio já foi conferido. Para ele o NoPaper é só essa tela (o Início), sem busca e sem outros
  menus, com o **histórico de envios** separado por mês, com busca e filtros por tipo e mês. Esse histórico
  é o registro fiel do que ele mandou: se o espaço tirar um documento da lista, o registro e o arquivo continuam com
  ele. O contador também pode **remover** o que enviou: se ninguém conferiu, o documento é apagado; se já
  foi conferido, sai só do histórico dele.
- **Conferir e lançar**: quem tem a permissão “Conferir e lançar os documentos do contador” vê tudo o que
  chegou, com o valor e o vencimento já lidos das guias. **Lançar conta** abre a nova conta a pagar com a
  descrição sugerida (ex.: “DAS – Out/2026”), valor, vencimento e código de barras preenchidos e o arquivo
  anexado; **Importar na folha** abre a importação dos holerites com o PDF enviado. Também dá para marcar
  como lançado, dispensar ou tirar da lista (o contador continua com o registro do envio).
- **Aviso de documento novo**: selo no menu e faixa no Início para quem confere; e, com os alertas do
  espaço ligados, mensagem na hora por Telegram e e-mail (Configurações → Alertas → “Avisar quando o
  contador enviar documentos”).

- **Remover conta de usuário** (Plataforma → Usuários): além de desativar (agora com botão direto na lista,
  que bloqueia o acesso e pode ser desfeito), dá para **remover** a conta. Ela sai de todos os espaços e das
  listas, e o e-mail e o usuário ficam livres; nada do que a pessoa fez é apagado — contas lançadas, anexos
  e a auditoria continuam com o nome dela. Dono de espaço e o último administrador da plataforma não podem
  ser removidos.

- **Membros**: ao adicionar um membro, dá para **escolher uma conta que já existe** em vez de digitar o
  e-mail (administrador da plataforma vê todas as contas; os demais, as pessoas com quem já dividem algum
  espaço).
- **Plataforma → Usuários → Editar**: nova seção **Espaços**, para colocar a conta num espaço, escolher os
  grupos dela em cada um ou tirá-la de lá, sem precisar entrar no espaço.

### Corrigido
- PDFs cheios de números (holerites, relatórios) não são mais confundidos com boleto na leitura automática
  de anexos.

## [1.9.0] - 2026-11-10

### Novo
- **Importar holerites** (Folha de pagamento → **Importar holerites**): envie o PDF que o contador manda
  com os holerites de todos. Cada holerite entra detalhado no lançamento do funcionário (salário,
  diferença salarial, horas extras, INSS, consignado…), já conferido com o valor líquido — não precisa
  mais digitar. As duas vias de cada holerite contam uma vez só, e metas, comissões e descontos por fora
  não mudam. Na 1ª vez você confere quem é quem (a matrícula fica salva no cadastro) e a rubrica de cada
  linha do holerite (as que faltam são criadas); nos meses seguintes é só enviar e lançar. Antes de
  gravar, a tela mostra o que muda em cada pessoa. Quem recebe um valor diferente do holerite (ex.: sócia
  com pró-labore que recebe como funcionária) tem o campo **Líquido combinado**: a diferença entra por
  fora e é lembrada ao importar de novo. Salário já pago não é alterado.
- **Só holerite**: para quem tem holerite mas não recebe pela empresa (sócio que não trabalha, acordo…).
  Marque no cadastro do funcionário ou direto na importação: o holerite fica registrado no mês, sem
  valor a pagar, sem conta a pagar e sem custo, e a pessoa fica fora dos totais e da impressão da folha.
- Cadastro do funcionário: campo **Matrícula no holerite**.

### Alterado
- **Importar vendas (comissões)** e **Importar holerites** sugerem a folha certa quando a folha do espaço é
  contada pelo mês do pagamento: vendas e holerites de outubro entram na folha de novembro (quem trabalha
  num mês recebe no seguinte). O mês continua podendo ser trocado na janela.
- Dois modelos de holerite são reconhecidos: “Recibo de Pagamento de Salário” e “Demonstrativo de Pagamento
  de Salário” (neste, o CPF do holerite já preenche o cadastro de quem for criado na importação).
- **Pró-labore sem FGTS**: vencimento do holerite marcado como **sem FGTS** (Configurar → Rubricas) não entra
  no cálculo de FGTS, 13º e férias do custo da empresa. A rubrica “Pró-labore” já nasce assim.

## [1.8.0] - 2026-11-10

### Novo
- **Importar a fatura do cartão em OFX** (Cartões → **Importar fatura**): escolha o arquivo exportado
  no app do banco e confira antes de importar. A fatura é sugerida pelas datas das compras; a descrição
  vem limpa (sem a cidade) e pode ser editada; a categoria é sugerida pelo que você usou antes na mesma
  loja. Compra parcelada (ex.: 02/12) entra nesta fatura e as parcelas seguintes já vão para as próximas.
  Estornos abatem da fatura; o pagamento da fatura anterior fica de fora. O que já está lançado é
  reconhecido e não entra de novo, e cada importação pode ser desfeita (enquanto nenhuma fatura com
  lançamentos dela estiver paga). Parcela futura nunca cai em fatura já paga.
- **Categorias do cartão**: as compras no cartão agora têm categorias próprias (Cartões → **Categorias**),
  separadas das de Contas a pagar — lá a fatura inteira continua com a categoria escolhida no cadastro do
  cartão. Crie, renomeie, mude a cor ou apague (as compras vão para outra categoria). Todo espaço começa com
  uma lista pronta (Supermercado, Combustível, Compras online, Assinaturas, Saúde e farmácia, Seguros…) e as
  compras já existentes foram classificadas pelo nome da loja (a categoria de contas a pagar que elas tinham
  deixa de ser usada nas compras; confira e ajuste em Editar, se quiser).
- **Gastos por categoria na fatura**: valor, percentual e total consumido de cada categoria do cartão; clique
  numa categoria para ver só as compras dela. Também no Relatório, em "Dentro das faturas de cartão".
- A categoria da compra é sugerida pelo nome da loja (na importação da fatura e ao lançar à mão) e, depois, pelo
  que você usou antes na mesma loja. Ao trocar a categoria de uma compra, dá para mudar junto as outras da mesma loja.

### Corrigido
- Janelas Categorias e Pastas de Contas a pagar/receber mostravam "0 conta(s)" em todas.

## [1.7.0] - 2026-11-09

### Novo
- **Contas bancárias e extrato OFX** (espaços Pessoal e Empresa): importe o extrato exportado do banco
  em OFX (padrão ou com datas ISO 8601). A conta bancária é reconhecida pelo banco, agência e número do
  arquivo (ou cadastrada na hora), o saldo do extrato fica guardado e lançamentos já importados não
  entram de novo.
- **Conciliação** do extrato com as contas a pagar e a receber, em três modos: **Só conferir** (o que
  está no extrato e no NoPaper, só no extrato e só no NoPaper, sem alterar nada), **Ligar às contas**
  (o NoPaper sugere o par pelo mesmo valor e data próxima; ao aplicar, dá baixa na data do banco ou só
  liga se a conta já estava paga) e **Ligar e criar contas** (o que sobrar vira conta nova já paga, na
  categoria escolhida — dá para marcar vários de uma vez). Lançamentos podem ser ignorados, e tudo pode
  ser desfeito lançamento a lançamento ou por importação.
- Permissões novas em Grupos: ver contas bancárias, importar/conciliar extratos e cadastrar contas
  bancárias.

### Melhorado
- Listas de escolha (categoria, pasta, tipo, mês…) no computador abrem uma lista própria do NoPaper,
  que fica aberta com um clique — antes, em alguns sistemas a lista do navegador fechava ao soltar o
  botão do mouse. No celular e no tablet continua o seletor do próprio aparelho.
- Cadastro da conta bancária: o banco é escolhido com busca (nome ou código).

## [1.6.0] - 2026-11-09

### Novo
- Folha de pagamento: **comissões pelo relatório de vendas**. Em Configurar → Comissões, crie as
  regras (grupos de produtos, % sobre o valor de vendas ou R$ por unidade, metas como "30 unidades ou
  mais paga R$ 5 por unidade" e a rubrica onde o valor entra). Todo mês, no botão **Importar vendas**
  da Folha de pagamento, envie o PDF "Vendas Vendedor e Grupo Produtos": o mês da folha vem do período
  do relatório (dá para trocar), a prévia mostra a conta de cada vendedor e, ao confirmar, os valores
  entram nos lançamentos (importar de novo substitui, não duplica). Depois de importar, o mês mostra o
  resumo das comissões e o botão **Ver comissões**, que reabre a tela para conferir, mudar as ligações
  de vendedores ou lançar de novo após mudar uma regra (sem enviar o PDF outra vez).
- Cadastro do funcionário: campo **Código de vendedor** (o número do relatório de vendas). Só quem tem
  código recebe comissão; dá para ligar também na hora de importar o relatório.

### Melhorado
- Janelas de cadastro e configuração (configurar a folha, funcionário, lançamento e mês da folha,
  contas a pagar/receber, cartão e compra no cartão, categoria, pasta, grupo, membro e usuário):
  **Salvar** grava e mantém a janela aberta, com o aviso "Alterações não salvas"/"Tudo salvo";
  **Fechar** fecha quando você quiser e pergunta antes de descartar o que não foi salvo. Ao criar algo,
  a janela continua aberta já editando o que foi criado (na compra do cartão, fica pronta para a
  próxima compra).

## [1.5.0] - 2026-11-06

### Novo
- Folha de pagamento: o botão **Imprimir** abre uma janela para escolher as colunas que vão para o
  papel (por exemplo, tirar uma campanha que acabou ou a coluna "Por fora") e mudar a ordem delas
  com as setas. A escolha fica salva para os próximos meses. Um extra desmarcado que tenha valor no
  mês entra na coluna **Outros extras**, para o total do salário continuar fechando; extras sem valor
  no mês já não aparecem.

## [1.4.1] - 2026-11-06

### Corrigido
- Folha de pagamento: o indicador "Pelo holerite" virou **Líquido dos holerites** e agora bate com a
  soma da coluna Holerite. Quando os descontos de um funcionário passam dos extras e são abatidos do
  próprio salário, o indicador mostra quanto foi abatido, e a linha dele avisa "desconto maior que os
  extras" com o valor que será depositado.
- O botão **Ordenar** das seções do lançamento aparece também em salários já pagos (a ordem é uma
  configuração geral e não altera o lançamento).

## [1.4.0] - 2026-11-06

### Novo
- Folha de pagamento: **imprimir a folha do mês** em A4 paisagem, no formato da planilha — líquido do
  holerite, uma coluna para cada valor fora do holerite usado no mês (Meta global, Meta individual,
  Vitaminas…), total do salário, descontos, salário a pagar e valor por fora, com totais.
- Rubricas novas no holerite: **Diferença salarial**, **Periculosidade** e **Empréstimo consignado**
  (criadas também nos espaços que já usam a folha).
- A **ordem das rubricas** pode ser mudada em Configurar → Rubricas (setas ↑ ↓) ou direto no
  lançamento (botão **Ordenar** de cada seção); o lançamento e a impressão seguem essa ordem.
- **Custo para a empresa** de cada funcionário calculado pela legislação, sobre o bruto do holerite:
  FGTS 8%, INSS patronal conforme o regime tributário (Simples Nacional: já está no DAS; Simples
  anexo IV ou Lucro Presumido/Real: 20% + RAT + terceiros), reservas mensais de 13º e de férias + 1/3
  com os encargos delas, e outros custos lançados (vale-alimentação, parte da empresa no VT…).
  Regime, alíquotas e reservas ficam em Configurar → **Custos**.

- Funcionários: **histórico mais completo** — total pago até hoje, média por mês, quanto foi pelo
  holerite e por fora, e cada ano com o total pago (anos anteriores recolhidos).
- Funcionários: campo **Telefone / WhatsApp**, com botão para abrir a conversa no WhatsApp.

### Alterado
- O FGTS deixou de ser digitado: é calculado sozinho (8% do total de vantagens). A seção "Encargos da
  empresa" virou **Outros custos da empresa**, para benefícios pagos pela empresa.

### Corrigido
- Holerite detalhado agora fecha com o papel: mostra Total de vantagens, Total de descontos e Valor
  líquido como no holerite e pede o **valor líquido do holerite** para conferir. Se as rubricas não
  baterem com ele, avisa quanto falta ou sobra e não deixa salvar. Lançamentos detalhados sem
  conferência aparecem como "holerite não conferido" na lista do mês.

## [1.3.0] - 2026-11-05

### Novo
- **Folha de pagamento** (só em espaços do tipo Empresa): cadastro de funcionários (CPF, cargo,
  admissão, PIX e dados bancários) e a folha de cada mês com o líquido do holerite — digitado ou
  detalhado em rubricas (salário base, INSS, IRRF, vale-transporte…) —, os valores pagos fora do
  holerite (metas, vitaminas, comissão, hora extra) e os descontos de produtos/vales. Mostra quanto vai
  pelo holerite e quanto vai por fora, os encargos (FGTS) e o custo total para a empresa.
- Cada funcionário do mês vira uma conta a pagar "Salário Fulano – Nov/2026", com o PIX dele, na
  categoria e pasta escolhidas em Configurar (padrão: Salário / FUNCIONARIO). Valor e vencimento seguem
  a folha; depois de pago, o lançamento fica travado até reverter o pagamento.
- Abrir um mês novo já traz os funcionários ativos com o líquido e as rubricas fixas do último mês.
- Importação do histórico a partir da planilha da folha (um bloco por mês), com prévia mês a mês,
  avisos e opção de desfazer. Os meses importados ficam só como histórico, sem criar contas a pagar.
- Novas permissões de grupo: ver a folha, lançar/editar o mês e gerenciar funcionários/rubricas.

### Melhorado
- Cartões: os dias de fechamento e de vencimento agora são escolhidos numa grade de dias (a lista
  longa fechava sozinha em alguns navegadores), e o cadastro explica com as datas reais em qual fatura
  cai uma compra feita hoje.
- Datas de Contas a pagar e a receber (vencimento, data do pagamento, parcelas, baixa em massa) e da
  folha agora são escolhidas num calendário próprio, igual em todos os navegadores e no iPhone, com
  atalho para hoje e troca rápida de mês/ano.

### Corrigido
- No celular, o cadastro de conta ficava mais largo que a tela (a barra de "Repetição" empurrava o
  diálogo) e cortava o botão de salvar.

## [1.2.1] - 2026-11-04

### Corrigido
- Cartões no iPhone: na imagem do cartão, o nome do titular e as datas de fechamento e vencimento
  ficavam cortados (o Safari do iOS calculava a altura do cartão de outro jeito). Agora o cartão tem a
  altura de um cartão de verdade e cresce se o texto precisar, sem cortar nada.

## [1.2.0] - 2026-11-04

### Corrigido
- **iPhone (app instalado na tela de início):** o topo ficava por baixo do relógio/notch e o menu não
  respondia ao toque. O app agora respeita as áreas seguras da tela (topo, laterais e indicador de
  início) e a barra de status segue a cor do tema. *Para valer no app já instalado, remova o ícone e
  adicione de novo pelo Safari (Compartilhar → Adicionar à Tela de Início).*
- No iOS, tocar num campo de texto dava zoom na página e ela não voltava.
- Início e Relatórios: no celular, quadros como "Precisa de atenção", "Por categoria" e "Maiores contas"
  passavam da largura da tela e cortavam os valores.
- Contas a pagar/receber em telas de notebook (até ~1500 px): a coluna de ações da tabela ficava cortada.
  Pasta e data de pagamento passam para dentro das colunas Descrição e Situação nessas telas.

### Alterado
- Celular e tablet repensados:
  - Contas a pagar/receber viram cartões (1 coluna no celular, 2 no tablet), com **Ordenar**,
    **selecionar pendentes** e botão de copiar descrição + valor. Os filtros de dia, pasta e categoria
    ficam recolhidos no botão **Filtros** no celular, e os indicadores do mês rolam para o lado.
  - Configurações: no lugar da fileira de abas que escondia itens, uma lista com todas as seções.
  - Cabeçalho, menu lateral, diálogos (abrem por baixo, como folha) e botões de ação com áreas de
    toque maiores; avisos (toasts) não ficam sob a barra de status.
  - Gráfico mês a mês: no toque, o 1º toque mostra o resumo do mês e o 2º abre a lista.
  - Início em 2 colunas no tablet; carrossel de cartões com encaixe ao deslizar.

## [1.1.1] - 2026-11-04

### Adicionado
- Filtro **Dia** em Contas a pagar e a receber: um botão para cada dia que tem vencimento no mês (com a
  quantidade de contas e um ponto vermelho se houver atraso); dá para escolher mais de um dia. A soma
  da lista e a exportação "como está na tela" respeitam o filtro.

### Corrigido
- Contas do mesmo dia apareciam em ordem aleatória. Agora, depois do vencimento, a ordem é alfabética
  pela descrição (sem diferenciar maiúsculas e acentos) — na lista, na exportação e nos alertas.

## [1.1.0] - 2026-11-04

### Adicionado
- Repetição **Semanal** e **Quinzenal** para contas a pagar e a receber (academia, diarista…): o dia da
  semana vem do primeiro vencimento; dá para definir quantas vezes, valores diferentes em cada uma ou
  "repetir sem data para acabar" (o sistema mantém 6 meses lançados e cria os seguintes sozinho).
  Cada semana é uma conta própria: paga separada, com comprovante, alertas e relatórios.

## [1.0.2] - 2026-11-04

### Adicionado
- Cartões: botão **Reverter pagamento** na fatura paga, e uma linha mostrando em que mês a fatura está em
  Contas a pagar (paga ou pendente), com link direto.
- Atualizações: quando há arquivos do projeto alterados no servidor, a tela mostra quais são e como
  desfazer; o motivo do bloqueio aparece ao lado do botão de atualizar.

### Alterado
- Contas a pagar e a receber abrem em **Todas** (pagas e pendentes do mês), não mais só nas pendentes:
  faturas de cartão e contas já pagas aparecem sem precisar trocar o filtro.

## [1.0.1] - 2026-11-04

### Segurança
- Os cabeçalhos de segurança (HSTS, Referrer-Policy, Permissions-Policy) agora saem em todas as
  páginas e arquivos da interface — antes o nginx os descartava nas rotas com cabeçalhos próprios.
  Nas respostas da API eles não saem mais duplicados.

## [1.0.0] - 2026-11-04

Primeira versão pública.

### Adicionado
- Espaços (organizações) multiusuário com membros, grupos e permissões granulares (anti-escalada).
- Perfis de espaço **Pessoal** e **Empresa**, cada um com pastas e categorias padrão próprias;
  no 1º acesso o administrador escolhe nome e perfil do espaço inicial.
- Contas a pagar e a receber: pastas, categorias com cores (inclusive restritas), recorrência mensal/anual
  com ou sem fim, parceladas (até 420 parcelas, com nº inicial — ex.: 42/213), anexos (boleto, nota,
  comprovante) com leitura automática, filtros, KPIs e exportação (planilha e ZIP).
- Cartões de crédito: ciclo de fechamento, compras parceladas, fatura que vira conta a pagar, cor preta,
  logos das bandeiras, titular no cartão; edição clicando no cartão e exclusão com confirmação segura.
- Importação de planilhas com mapeamento, prévia e desfazer.
- Relatórios e painel inicial com gráficos.
- Alertas por Telegram e e-mail; backups agendados (local + remoto via rclone/SFTP) verificados,
  e restauração pela web com rollback automático.
- Auditoria com filtros e modo detalhado (antes → depois).
- **Atualização pela interface** (Configurações → Plataforma → Atualizações): mostra as Releases novas
  do GitHub com as notas, exige um backup completo feito na hora e volta sozinha para a versão anterior
  se algo falhar. Releases criadas automaticamente a partir deste CHANGELOG ao publicar uma tag.
- **Logoff por inatividade** configurável em Configurações → Plataforma → Segurança (padrão 60 min,
  de 5 min a 24 h), com aviso 1 minuto antes; também aplicado pelo servidor.
- Tela de entrada com três animações que se alternam a cada acesso; menu lateral com degradê.
- PWA (instala como app); temas claro e escuro.
- Versão do sistema visível no menu lateral, gravada nos backups e aviso de "nova versão disponível".
- Dados permanentes numa pasta do servidor, fora dos containers: `/storage/nopaper` (`DATA_PATH`), com
  subpastas `banco/`, `anexos/`, `backups/` e `atualizador/`.
- Guia de publicação com Traefik (inclusive um Traefik pronto em `deploy/traefik/`, com portas
  configuráveis), opção sem Traefik atrás de outro proxy (`deploy/porta-direta.yml`) e licença MIT.

### Segurança
- Senhas com Argon2id, sessão com token curto e renovação rotativa com detecção de reuso.
- Limite de tentativas de login por IP (só confiando no IP vindo dos proxies internos) e bloqueio de
  15 minutos por conta após 5 senhas erradas.
- Sair numa aba encerra a sessão em todas; os dados em cache são descartados ao sair.
