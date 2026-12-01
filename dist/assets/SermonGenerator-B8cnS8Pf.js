import{r as g,j as e,L as n,I as d,b as T,a as f,a0 as q,t as m}from"./index-Do4VcMUM.js";import{S as u,a as p,b as h,c as x,d as s,T as _}from"./select-pJIZmT4F.js";import{c as P,d as y,e as F,f as O}from"./index-Dq1y9Bdu.js";import{S as b}from"./sparkles-C98JFkWN.js";import"./index-D78-DD4P.js";import"./index-DErulQPf.js";import"./check-BvPtGYHr.js";import"./index-CYXVfPlG.js";function V({onSermonCreated:j,onCancel:I}){const[l,v]=g.useState(!1),[a,N]=g.useState({titulo:"",texto_biblico:"",tema:"",publico_alvo:"",tipo_sermao:"",tom:"",observacoes:""}),i=(o,t)=>{N(r=>({...r,[o]:t}))},C=async()=>{if(!a.texto_biblico||!a.tema||!a.publico_alvo||!a.tipo_sermao){m.error("Preencha todos os campos obrigatórios");return}v(!0);try{const o=`Você é um assistente teológico sábio e experiente, especializado em hermenêutica bíblica e homilética reformada. 
Sua tarefa é criar esboços de sermões estruturados, fiéis às escrituras, biblicamente sólidos e inspiradores.
Use linguagem pastoral acessível, mas teologicamente profunda.`,t=`Crie um esboço completo de sermão ${a.tipo_sermao} baseado em ${a.texto_biblico} com o tema "${a.tema}".

Público-alvo: ${a.publico_alvo}
Tom desejado: ${a.tom||"encorajador e pastoral"}
${a.observacoes?`Observações especiais: ${a.observacoes}`:""}

Estruture o sermão da seguinte forma:

**TÍTULO**: Crie um título impactante e relevante

**TEXTO BÍBLICO**: ${a.texto_biblico}

**INTRODUÇÃO**:
- Comece com uma ilustração contemporânea ou histórica relevante
- Contextualize o texto bíblico (autor, audiência, contexto histórico)
- Apresente o tema central de forma clara

**DESENVOLVIMENTO** (3 pontos principais):

**I. [Primeiro Ponto Principal]**
   - Exposição do texto bíblico
   - Referências cruzadas relevantes
   - Aplicação prática
   - Ilustração contextualizada

**II. [Segundo Ponto Principal]**
   - Exposição do texto bíblico
   - Referências cruzadas relevantes
   - Aplicação prática
   - Ilustração contextualizada

**III. [Terceiro Ponto Principal]**
   - Exposição do texto bíblico
   - Referências cruzadas relevantes
   - Aplicação prática
   - Ilustração contextualizada

**CONCLUSÃO**:
- Recapitule os pontos principais
- Faça um apelo prático e transformador
- Termine com esperança e encorajamento

**REFERÊNCIAS BÍBLICAS ADICIONAIS**:
Liste 5-7 textos relacionados para aprofundamento

Use formatação HTML simples (h2, h3, p, strong, em, ul, li) para estruturar o conteúdo.`,r=await A(o,t),c={id:Date.now().toString(),titulo:a.titulo||S(r),texto_biblico:a.texto_biblico,tema:a.tema,publico_alvo:a.publico_alvo,tipo_sermao:a.tipo_sermao,conteudo_html:r,conteudo_plain:E(r),tags:D(a.tema,a.texto_biblico),data_criacao:new Date().toISOString().split("T")[0],data_pregado:null,status_pregado:!1,local_pregado:""};j(c),m.success("Sermão gerado com sucesso!")}catch(o){console.error("Erro ao gerar sermão:",o),m.error("Erro ao gerar sermão. Tente novamente.")}finally{v(!1)}},A=async(o,t)=>(await new Promise(r=>setTimeout(r,2e3)),`<h2>A Fé Que Transforma Montanhas</h2>

<p><strong>Texto Bíblico:</strong> ${a.texto_biblico}</p>

<h3>Introdução</h3>
<p>Em uma época marcada por incertezas e desafios aparentemente intransponíveis, Jesus nos convida a uma jornada de fé extraordinária. O texto de hoje nos revela não apenas o poder da fé, mas sua natureza transformadora que pode literalmente mover montanhas em nossas vidas.</p>

<p>No contexto bíblico, Jesus havia acabado de amaldiçoar uma figueira, demonstrando seu poder sobre a criação. Os discípulos, admirados, questionaram como aquilo aconteceu. A resposta de Jesus vai muito além do milagre observado - Ele nos ensina sobre o princípio fundamental da fé que opera maravilhas.</p>

<h3>I. A Natureza da Fé Genuína</h3>
<p>A fé bíblica não é um sentimento vago ou esperança ingênua. É uma confiança sólida, fundamentada no caráter e nas promessas de Deus. Jesus nos ensina que a fé genuína tem características específicas:</p>

<ul>
<li><strong>É direcionada a Deus:</strong> "Tende fé em Deus" - não em nós mesmos ou em circunstâncias</li>
<li><strong>É ativa e declarativa:</strong> "Diga a este monte" - a fé se expressa em palavras e ações</li>
<li><strong>É livre de dúvidas:</strong> "E não duvidar no coração" - confiança total no poder de Deus</li>
</ul>

<p><em>Referências cruzadas: Hebreus 11:1, Tiago 1:6-8, Romanos 10:17</em></p>

<p><strong>Aplicação:</strong> Em que áreas de sua vida você tem colocado sua confiança? Sua fé está ancorada no caráter imutável de Deus ou nas circunstâncias mutáveis?</p>

<p><strong>Ilustração:</strong> Como um alpinista confia na segurança de sua corda para escalar, nossa fé deve estar firmemente ancorada em Deus, permitindo-nos enfrentar as "escaladas" mais desafiadoras da vida.</p>

<h3>II. O Poder da Oração com Fé</h3>
<p>Jesus conecta diretamente a fé com a oração. Não são elementos separados, mas intimamente entrelaçados. A oração é o veículo através do qual nossa fé é expressa e ativada.</p>

<ul>
<li><strong>Oração específica:</strong> "Tudo quanto em oração pedirdes" - seja específico em suas petições</li>
<li><strong>Expectativa confiante:</strong> "Crede que recebestes" - ore com a certeza de que Deus ouve e responde</li>
<li><strong>Tempo presente da fé:</strong> A fé opera no presente, não apenas no futuro</li>
</ul>

<p><em>Referências cruzadas: Filipenses 4:6-7, 1 João 5:14-15, Mateus 7:7-11</em></p>

<p><strong>Aplicação:</strong> Suas orações refletem fé genuína ou mera repetição de palavras? Você ora esperando resposta ou apenas cumprindo um ritual?</p>

<p><strong>Ilustração:</strong> Um agricultor que planta sementes demonstra fé na colheita futura. Ele não espera ver os frutos imediatamente, mas age com a certeza de que a semente germinará. Nossa oração deve ter essa mesma qualidade de fé.</p>

<h3>III. Removendo as Montanhas da Vida</h3>
<p>As "montanhas" em nossas vidas representam obstáculos aparentemente impossíveis: crises, relacionamentos quebrados, desafios financeiros, enfermidades, ou barreiras espirituais. Jesus nos assegura que a fé tem poder para remover esses obstáculos.</p>

<ul>
<li><strong>Identificação:</strong> Reconheça qual é a "montanha" em sua vida</li>
<li><strong>Confrontação:</strong> Não ignore o problema, mas enfrente-o com fé</li>
<li><strong>Declaração:</strong> Fale à montanha com autoridade baseada nas promessas de Deus</li>
<li><strong>Persistência:</strong> Mantenha sua fé mesmo quando a resposta demora</li>
</ul>

<p><em>Referências cruzadas: 2 Coríntios 5:7, Isaías 40:31, Salmo 121:1-2</em></p>

<p><strong>Aplicação:</strong> Qual montanha você precisa confrontar hoje com fé? Que passo de fé Deus está pedindo que você dê?</p>

<p><strong>Ilustração:</strong> A história de David e Golias nos mostra que quando enfrentamos nossos gigantes com fé em Deus, o impossível se torna possível. David não focou no tamanho do gigante, mas no poder do Deus a quem servia.</p>

<h3>Conclusão</h3>
<p>Jesus nos convida hoje a uma fé que não apenas crê em teoria, mas age em poder. Uma fé que não é abalada pelas circunstâncias porque está fundamentada em quem Deus é. Uma fé que ora com expectativa, crendo que Deus é poderoso para fazer infinitamente mais do que pedimos ou pensamos.</p>

<p>As montanhas em sua vida não precisam ser permanentes. Com fé em Deus, oração perseverante e obediência à Sua palavra, você verá essas barreiras sendo removidas. Não pela sua força, mas pelo poder de Deus operando através da sua fé.</p>

<p><strong>Apelo Prático:</strong></p>
<ul>
<li>Esta semana, identifique uma "montanha" em sua vida e comece a orar especificamente sobre ela</li>
<li>Declare diariamente as promessas de Deus sobre sua situação</li>
<li>Dê um passo de fé prático, mesmo que pequeno, na direção da vitória</li>
<li>Compartilhe com alguém de confiança para que orem com você</li>
</ul>

<p>Lembre-se: a fé não é ausência de dúvidas, mas a escolha de confiar em Deus apesar delas. Hoje, faça essa escolha e veja Deus mover montanhas em sua vida!</p>

<h3>Referências Bíblicas Adicionais para Estudo</h3>
<ul>
<li>Hebreus 11:1-6 - A galeria da fé</li>
<li>Tiago 2:14-26 - Fé e obras</li>
<li>Mateus 17:20 - Fé como grão de mostarda</li>
<li>Romanos 4:18-21 - A fé de Abraão</li>
<li>2 Coríntios 4:13 - O espírito de fé</li>
<li>1 Pedro 1:6-9 - Fé provada</li>
<li>Efésios 6:16 - O escudo da fé</li>
</ul>`),S=o=>{const t=o.match(/<h2>(.*?)<\/h2>/);return t?t[1]:"Novo Sermão"},E=o=>o.replace(/<[^>]*>/g,"").substring(0,500),D=(o,t)=>{const r=[];r.push(o.toLowerCase());const c=t.split(" ")[0].toLowerCase();return r.push(c),r};return e.jsxs(e.Fragment,{children:[e.jsxs(P,{children:[e.jsxs(y,{className:"flex items-center gap-2",children:[e.jsx(b,{className:"w-5 h-5 text-purple-500"}),"Gerar Sermão com IA"]}),e.jsx(F,{children:"Crie um sermão estruturado usando Inteligência Artificial"})]}),e.jsxs("div",{className:"space-y-4 py-6 overflow-y-auto max-h-[calc(95vh-180px)]",children:[e.jsxs("div",{className:"space-y-4 p-4 bg-blue-50 dark:bg-blue-950/20 rounded-lg border border-blue-200 dark:border-blue-900",children:[e.jsx("p",{className:"text-sm",children:"Campos obrigatórios"}),e.jsxs("div",{className:"space-y-2",children:[e.jsxs(n,{htmlFor:"texto-biblico",children:["Texto Bíblico ",e.jsx("span",{className:"text-red-500",children:"*"})]}),e.jsx(d,{id:"texto-biblico",placeholder:"Ex: Marcos 11:22-24",value:a.texto_biblico,onChange:o=>i("texto_biblico",o.target.value)})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsxs(n,{htmlFor:"tema",children:["Tema Central ",e.jsx("span",{className:"text-red-500",children:"*"})]}),e.jsx(d,{id:"tema",placeholder:"Ex: Fé, Amor, Santidade",value:a.tema,onChange:o=>i("tema",o.target.value)})]}),e.jsxs("div",{className:"grid grid-cols-2 gap-4",children:[e.jsxs("div",{className:"space-y-2",children:[e.jsxs(n,{htmlFor:"tipo-sermao",children:["Tipo ",e.jsx("span",{className:"text-red-500",children:"*"})]}),e.jsxs(u,{value:a.tipo_sermao,onValueChange:o=>i("tipo_sermao",o),children:[e.jsx(p,{id:"tipo-sermao",children:e.jsx(h,{placeholder:"Escolha"})}),e.jsxs(x,{children:[e.jsx(s,{value:"Expositivo",children:"Expositivo"}),e.jsx(s,{value:"Temático",children:"Temático"}),e.jsx(s,{value:"Textual",children:"Textual"}),e.jsx(s,{value:"Narrativo",children:"Narrativo"}),e.jsx(s,{value:"Evangelístico",children:"Evangelístico"})]})]})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsxs(n,{htmlFor:"publico",children:["Público ",e.jsx("span",{className:"text-red-500",children:"*"})]}),e.jsxs(u,{value:a.publico_alvo,onValueChange:o=>i("publico_alvo",o),children:[e.jsx(p,{id:"publico",children:e.jsx(h,{placeholder:"Escolha"})}),e.jsxs(x,{children:[e.jsx(s,{value:"Geral",children:"Geral"}),e.jsx(s,{value:"Igreja Local",children:"Igreja Local"}),e.jsx(s,{value:"Jovens",children:"Jovens"}),e.jsx(s,{value:"Adultos",children:"Adultos"}),e.jsx(s,{value:"Idosos",children:"Idosos"}),e.jsx(s,{value:"Crianças",children:"Crianças"}),e.jsx(s,{value:"Não Crentes",children:"Não Crentes"})]})]})]})]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("p",{className:"text-sm text-muted-foreground",children:"Campos opcionais (para personalização)"}),e.jsxs("div",{className:"space-y-2",children:[e.jsx(n,{htmlFor:"titulo-custom",children:"Título Personalizado (opcional)"}),e.jsx(d,{id:"titulo-custom",placeholder:"Deixe em branco para a IA sugerir",value:a.titulo,onChange:o=>i("titulo",o.target.value)})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsx(n,{htmlFor:"tom",children:"Tom do Sermão (opcional)"}),e.jsxs(u,{value:a.tom,onValueChange:o=>i("tom",o),children:[e.jsx(p,{id:"tom",children:e.jsx(h,{placeholder:"Selecione o tom"})}),e.jsxs(x,{children:[e.jsx(s,{value:"Encorajador",children:"Encorajador"}),e.jsx(s,{value:"Desafiador",children:"Desafiador"}),e.jsx(s,{value:"Consolador",children:"Consolador"}),e.jsx(s,{value:"Evangelístico",children:"Evangelístico"}),e.jsx(s,{value:"Profético",children:"Profético"}),e.jsx(s,{value:"Pastoral",children:"Pastoral"})]})]})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsx(n,{htmlFor:"observacoes",children:"Observações Especiais"}),e.jsx(_,{id:"observacoes",placeholder:"Ex: Incluir ilustrações sobre família, enfatizar aplicação prática, usar linguagem jovem...",rows:4,value:a.observacoes,onChange:o=>i("observacoes",o.target.value)})]})]}),e.jsxs("div",{className:"bg-muted/30 rounded-lg p-4 space-y-2",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx(T,{className:"w-4 h-4 text-[#95C121]"}),e.jsx("p",{className:"text-sm",children:"Dicas para melhores resultados"})]}),e.jsxs("ul",{className:"text-xs text-muted-foreground space-y-1 ml-6",children:[e.jsx("li",{children:"• Seja específico no tema central do sermão"}),e.jsx("li",{children:"• Indique o contexto do público-alvo"}),e.jsx("li",{children:"• Use as observações para personalizar o conteúdo"}),e.jsx("li",{children:"• Após gerar, você pode editar e refinar o texto"}),e.jsx("li",{children:"• A IA é uma ferramenta de auxílio, sempre revise o conteúdo teológico"})]})]}),e.jsxs("div",{className:"bg-yellow-50 dark:bg-yellow-950/20 rounded-lg p-4 space-y-2 border border-yellow-200 dark:border-yellow-900",children:[e.jsx("p",{className:"text-sm",children:"⚠️ Integração com OpenAI"}),e.jsx("p",{className:"text-xs text-muted-foreground",children:"Para usar a geração real com IA, você precisará configurar sua API Key da OpenAI no backend. Por enquanto, este é um protótipo funcional com conteúdo de exemplo."})]})]}),e.jsxs(O,{className:"gap-2",children:[e.jsx(f,{variant:"outline",onClick:I,disabled:l,className:"flex-1",children:"Cancelar"}),e.jsx(f,{onClick:C,disabled:l,className:"flex-1 bg-[#002645] hover:bg-[#95C121]",children:l?e.jsxs(e.Fragment,{children:[e.jsx(q,{className:"w-4 h-4 mr-2 animate-spin"}),"Gerando..."]}):e.jsxs(e.Fragment,{children:[e.jsx(b,{className:"w-4 h-4 mr-2"}),"Gerar Sermão"]})})]})]})}export{V as SermonGenerator};
