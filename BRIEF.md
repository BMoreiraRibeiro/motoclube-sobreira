# Moto Clube de Sobreira: briefing do site

Tudo o que é preciso para refazer o site do zero. Estado a 15 de dezembro de 2026.

## O clube

- **Nome:** Moto Clube de Sobreira
- **Local:** Vila de Sobreira, Paredes (Vale do Sousa)
- **Lema / frase do Instagram:** "Moto Clube de Sobreira com valores da nossa terra."
- **Passeio semanal:** todos os domingos às 9h00, saída da Alameda de São Pedro, em Sobreira
- **Redes:**
  - Instagram: https://www.instagram.com/motoclubesobreira/ (@motoclubesobreira)
  - Facebook: https://www.facebook.com/p/Moto-Clube-Sobreira-61592770791969/
  - Mensagem direta no Instagram: https://ig.me/m/motoclubesobreira
- **Ainda não sabemos:** ano de fundação, número de sócios, quilómetros feitos, email, telefone ou WhatsApp, regras e quota de sócio. Não inventar estes dados.

## Eventos

| Evento | Data | Local | Tipo |
|---|---|---|---|
| Passeio do Pai Natal | 29 de novembro de 2026 | Besteiros | Participámos. Organizado pelo Moto Clube Rodas & Pregos com a Câmara Municipal de Paredes. Não é uma ação solidária. |

- O passeio de domingo **não conta como evento**: tem uma secção própria, "Passeios em grupo".
- Ainda não há eventos organizados pelo clube.

## Marca

- **Logótipo:** `assets/logo.jpg` (640x640). Emblema azul-marinho e dourado com:
  - uma corrente de mota à volta;
  - o brasão da Vila de Sobreira;
  - uma chave e uma biela;
  - uma mota e uma chávena de café.
- **Cores:**

  | Nome | Hex |
  |---|---|
  | navy | `#0b1626` |
  | navy-2 | `#12223a` |
  | navy-3 | `#1b3152` |
  | dourado | `#d4ad5a` |
  | dourado claro | `#ecd08d` |
  | creme (texto) | `#f4ecdb` |
  | cinza (texto secundário) | `#a9b4c4` |

- **Letra:** Anton para os títulos, em maiúsculas; Barlow 400, 500 e 600 para o texto. Vêm do Google Fonts.
- **Valores:** Estrada, Solidariedade e Café ("cada volta acaba à mesa").

## Fotografias

- **Pasta:** `assets/img/pai-natal/01..13.jpg`, cada uma com uma versão `-sm.jpg` (900px no lado maior).
- **Origem:** WhatsApp, que apaga o EXIF. Por isso estão ordenadas pela ordem de envio.
- **Usos:**
  - `01` é a foto de grupo, a principal da galeria;
  - `07` é panorâmica e serve de fundo escuro no topo;
  - `13` mostra sócios de costas, com o emblema nos coletes.
- O zip original também trazia 2 vídeos, ainda por usar.

## Páginas

### index.html

1. **Cabeçalho fixo**
   - Logótipo e nome.
   - Ligações: O Clube, Passeios, Eventos.
   - Botão "Tornar-me sócio", que abre socio.html.
   - Ícones do Instagram e do Facebook à direita.
2. **Barra de progresso em forma de estrada.** Uma 🏍️ percorre a linha tracejada no topo do ecrã até à 🏁.
3. **Topo.** Tem de caber num ecrã.
   - Fundo: foto escura.
   - Emblema dentro de uma corrente que roda.
   - Etiquetas "Vila de Sobreira · Paredes" e "Passeio aos domingos · 9h00".
   - Título "Moto Clube / de Sobreira", com a segunda linha a dourado.
   - Texto: "Estrada, amizade e café…".
   - Botões "Ver eventos" e "Seguir no Instagram". Sem botão de sócio aqui.
   - Selo redondo com o texto "MOTO CLUBE DE SOBREIRA · ESTRADA · CAFÉ", que roda com o scroll e tem o centro vazio.
4. **Faixa dourada** "Estrada · Amizade · Café · Sobreira", que se move com o scroll.
5. **O Clube.**
   - Frase grande, com as palavras a acenderem com o scroll.
   - 3 cartões (Estrada, Solidariedade, Café) com números 01, 02 e 03 só em contorno.
6. **Passeios em grupo.**
   - Domingos 9h00, Alameda de São Pedro.
   - Botões "Confirmar presença" (mensagem no Instagram), "Adicionar ao calendário" (`assets/passeio-domingo.ics`, semanal) e "Ver no mapa".
   - Contagem decrescente para a próxima saída, com o dia e a data (ex.: "Domingo, 20 de dezembro").
   - Previsão do tempo para as 9h00 desse dia, da Open-Meteo, sem chave: Sobreira em 41.1484, -8.3842, fuso Europe/Lisbon.
7. **Eventos.**
   - Filtros: Todos, Organizados por nós, Em que participámos.
   - Lista de eventos.
   - Galeria do Passeio do Pai Natal: a foto de grupo grande e um carrossel das restantes 12.
   - Cartões do Instagram e do Facebook.
8. **Rodapé.** Logótipo, nome, local e © Moto Clube de Sobreira. Tem uma buzina 📯 escondida que faz "fon-fon".

### socio.html

- Mesmo cabeçalho, com "Tornar-me sócio" marcado.
- Bloco "Queres rodar connosco?" com os botões "Enviar mensagem no Instagram" e "Falar no Facebook".
- Dois passos: 01 "Manda mensagem" e 02 "Aparece num domingo".
- Tem de caber num ecrã.

## Decisões do clube (respeitar)

- **Carrossel:** sempre automático e em loop, sem pausa e sem barra de carregamento. Avança de 4 em 4 segundos e também tem setas.
- **Fotos:** no tamanho e proporção reais, nunca esmagadas.
- **Mecânica:** não há secção de mecânica.
- **Lema:** não há secção do lema com foto.
- **Por baixo de "Passeios em grupo":** não há foto.
- **Telemóvel primeiro:** botões com pelo menos 44px de altura.
- **Ideias rejeitadas:**
  - modo claro com interruptor de farol;
  - som de aceleração;
  - cartões que inclinam;
  - botão de ignição;
  - conta-rotações.
- **Ideias para mais tarde:**
  - contadores tipo conta-quilómetros, quando houver números reais;
  - vídeo no topo, quando os vídeos forem convertidos.

## Técnica

- **Site:** HTML, CSS e JavaScript simples, sem build. Ficheiros: `index.html`, `socio.html`, `css/style.css`, `js/main.js`, `js/next-ride.js` e `js/horn.js`.
- **Animações:** GSAP 3.15.1 e ScrollTrigger, guardados em `js/vendor` (sem CDN). Respeitam a opção "reduzir movimento" do sistema.
- **Testes:** `node test/next-ride.test.js` (cálculo da próxima saída e textos do tempo).
- **Correr localmente:** `npx http-server -p 5180`
- **Repositório:** github.com/BMoreiraRibeiro/motoclube-sobreira, **privado**. Para o GitHub Pages grátis tem de passar a público; ainda não está decidido.

## Em falta

- Email ou contacto, e as regras para ser sócio.
- Ano de fundação e números do clube.
- Mais fotografias de passeios, por ano ou por evento.
- Decidir onde alojar o site.
