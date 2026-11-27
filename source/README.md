# Nova proposta de portfólio

Proposta visual independente para Wellington Lima, construída em Next.js a partir das métricas e informações do portfólio existente. As versões anteriores não foram alteradas. Os dados de origem e observações sobre as métricas ficam em `data/portfolio.ts`.

Para executar: `npm ci` e `npm run dev`. Para validar a exportação estática: `npm run build`.

A interface usa como referências a hierarquia e o espaçamento da Vercel e o acabamento de superfícies e tipografia da Linear, mantendo a paleta própria do portfólio. O link com seta animada foi adaptado de um componente do Uiverse; a atribuição e a licença estão em `THIRD-PARTY-NOTICES.md`. A navegação fica disponível também em telas pequenas e a animação respeita a preferência por movimento reduzido.

Os links internos deslizam até a seção quando acionados pelo ponteiro; pelo teclado mantêm a navegação imediata para que o foco permaneça visível. Os destaques usam linhas, marca-texto e um ponto que se transforma em traço; cada animação ocorre uma vez ao entrar na tela. O conteúdo e os destaques permanecem visíveis quando a pessoa prefere movimento reduzido ou quando o navegador não dispõe de IntersectionObserver.

A navegação interna mantém o endereço sem fragmento durante o uso normal; links antigos com fragmento continuam levando à seção e são limpos depois do carregamento. Endereços inexistentes exibem a página 404 com retorno ao início. Em exportações estáticas, o servidor de hospedagem precisa servir `404.html` para caminhos desconhecidos.

A abertura digita a frase “Tecnologia que cuida de pessoas.” e revela o conteúdo em sequência, inspirada na entrada escalonada do [Hero Section 25 do Watermelon UI](https://ui.watermelon.sh/block/hero-25). Pode ser encerrada pelo botão ou pela tecla Escape e não aparece quando há preferência por movimento reduzido.

Depois da abertura, quando o cartão principal estiver visível, o número passa de 45 a 12 com desaceleração e mudança gradual de cor; ao chegar ao resultado, a unidade e “45 dias antes” aparecem suavemente. Com movimento reduzido, ou sem JavaScript, o cartão mostra os valores finais diretamente.

O fundo usa uma instância do Vanta NET com Three.js, carregada no navegador. O visitante pode pausar a animação; ela não é carregada quando há preferência por movimento reduzido e uma cor estática permanece disponível caso o WebGL falhe.

A malha usa opacidade moderada e véus suaves atrás dos textos para manter a animação perceptível e preservar a leitura. A capa e os cartões de resultados compartilham a mesma grade, com espaçamento adaptado para telas menores e alinhamento entre as áreas de destaque e texto.
