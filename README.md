# Mavi · portfólio

**[britomavi.com](https://britomavi.com)**

> *Curiouser and curiouser.* Portfólio de Maria Victória Brito, product designer. Em vez de uma grade de cases, uma experiência: você liga a TV, cai num túnel e lê cada projeto como uma revista.
>
> *Portfolio of Maria Victória Brito, product designer. Instead of a grid of case studies, an experience: you turn on the TV, fall down a tunnel and read each project like a magazine.*

---

## A experiência

1. **Abertura.** Três televisões antigas ligam com um clique, chiam e desligam. O nome "Maria Victória Brito" é digitado letra a letra e se transforma em "Mavi".
2. **O túnel.** A rolagem vira uma queda num túnel em 3D, passando pelas capas das revistas de cada projeto.
3. **As revistas.** Cada projeto abre como uma revista: capa, páginas de história e telas do produto que se animam sozinhas.
4. **O fim do túnel.** A queda termina na página Sobre mim.

Todo o site funciona em português e em inglês.

## Decisões de design

**Navegação que diz o que vai acontecer.** Não há botões de "próximo". O cursor muda de texto conforme a posição: "Próxima página", "Projeto anterior", "Ampliar". Quem lê não precisa adivinhar o que o clique faz.

**Telas vivas em vez de prints.** As telas dos produtos são protótipos em código, feitos para mostrar a interação dentro do portfólio. Elas se animam sozinhas: listas que carregam, cards que se movem, formulários que se completam. Assim dá pra ver como o produto funciona, não só o layout final. Qualquer tela pode ser ampliada.

**Uma estrutura de leitura para todos os cases.** Cada história tem três páginas: o contexto e o problema, as decisões e os trade-offs, e o resultado com números. Assim a leitura é rápida, e quem quer se aprofundar tem as telas ao lado.

**Revista de verdade.** As capas são só tipografia, em Inter Tight pesada com espaçamento apertado. O papel tem grão, sombra na lombada e pilha de páginas nas bordas. A capa que aparece no túnel 3D é desenhada com o mesmo código da capa do leitor, então as duas sempre batem.

**Som sob controle de quem visita.** Os navegadores só liberam áudio depois de um gesto, então o som da abertura começa no primeiro clique. Um botão no topo liga e desliga o som sem reiniciar nada.

## Projetos

| | Projeto | Sobre |
|---|---|---|
| 01 | **Domi** · QuintoAndar 🔒 | Inteligência artificial para automatizar a operação imobiliária |
| 02 | **Marketplace** · QuintoAndar 🔒 | Cadastro self-service que leva imobiliárias ao Marketplace em horas, ao invés de dias |
| 03 | **LiveOps** · Wildlife | Plataforma para criar e lançar ofertas e eventos nos jogos |
| 04 | **Immus** · Northwestern | Assistente de IA para acolher e apoiar quem está se mudando de país |

🔒 Os projetos do QuintoAndar estão sob NDA. O conteúdo deles fica criptografado neste repositório e no site, e só abre com senha. Para pedir a senha, me chama no [LinkedIn](https://www.linkedin.com/in/mariavgoncalves/).

## Como foi feito

- HTML, CSS e JavaScript puros, sem framework.
- [three.js](https://threejs.org) para o túnel; as capas são desenhadas em canvas e viram textura.
- Web Audio para os sons da abertura.
- Web Crypto (AES-GCM) para abrir os cases sob NDA direto no navegador, sem servidor.
- Um script em Python (`build.py`) junta tudo num único `index.html`, pronto para publicar.
- Publicado no [Netlify](https://netlify.com).

```
src/          código-fonte: página principal, um módulo por case, imagens e sons
public/       site gerado, que é o que vai pro ar (locked/ guarda os cases sob NDA, criptografados)
build.py      gera public/index.html a partir de src/
```

Para rodar: `python3 build.py` e abrir `public/index.html` no navegador.

---

Design e desenvolvimento por Maria Victória Brito, com o Claude como parceiro de código.
[LinkedIn](https://www.linkedin.com/in/mariavgoncalves/) · [mariavictoriabritog@gmail.com](mailto:mariavictoriabritog@gmail.com)
