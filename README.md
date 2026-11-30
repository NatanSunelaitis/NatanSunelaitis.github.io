# Portfólio · Natan Sunelaitis

Site estático, sem framework e sem etapa de build. Publicado pelo GitHub Pages a partir da branch `main`.

## Estrutura

```
index.html          conteúdo da página
css/styles.css      estilos; cores e fontes nas variáveis do topo
js/main.js          abas dos projetos e exibição das mídias
assets/img/         foto (recorte), imagens, capas dos vídeos, favicon e imagem de prévia
assets/video/       vídeos (.mp4)
assets/docs/        currículo em PDF
```

## Ver no computador

Na pasta do projeto:

```
python3 -m http.server 8000
```

Depois abra http://localhost:8000.

## Trocar textos

Todo o texto está no `index.html`. Os trechos que ainda faltam estão entre colchetes, como `[STACK]` ou `[NOME], [CARGO]`. Procure por `[` no arquivo, troque pelo texto final e apague os colchetes.

A data em "Atualizado em novembro de 2026" fica no bloco "No que estou trabalhando agora".

## Trocar mídias

Basta colocar o arquivo com o nome abaixo na pasta certa. Enquanto o arquivo não existe, o site mostra o marcador entre colchetes. Quando ele existe, o marcador some sozinho e não é preciso mexer no HTML.

| Onde aparece | Arquivo | Capa do vídeo (opcional) |
|---|---|---|
| Foto do topo (recorte com fundo transparente, .webp) | `assets/img/foto-recorte.webp` | |
| Cronograma do Pix Automático (4:3) | `assets/img/pix-cronograma.jpg` | |
| Vídeo do cartão, na aba Cartão de débito | `assets/video/cartao-apresentacao.mp4` | `assets/img/cartao-apresentacao-poster.jpg` |
| Vídeo do método | `assets/video/modelo-adaptado.mp4` | `assets/img/modelo-adaptado-poster.jpg` |
| Plataforma de treinamento | `assets/video/plataforma-treinamento.mp4` | `assets/img/plataforma-treinamento-poster.jpg` |
| Plataforma de RH | `assets/video/plataforma-rh.mp4` | `assets/img/plataforma-rh-poster.jpg` |
| CRM comercial | `assets/video/crm-comercial.mp4` | `assets/img/crm-comercial-poster.jpg` |
| Guia Jovem | `assets/video/guia-jovem.mp4` | `assets/img/guia-jovem-poster.jpg` |
| Vídeo de apresentação (seção Vídeos) | `assets/video/apresentacao.mp4` | `assets/img/apresentacao-poster.jpg` |
| Vídeo promocional do cartão | `assets/video/cartao-promocional.mp4` | `assets/img/cartao-promocional-poster.jpg` |
| Animação da interface | `assets/video/animacao-interface.mp4` | `assets/img/animacao-interface-poster.jpg` |

Dicas:

- Vídeos em MP4 (H.264), 16:9, até uns 20 MB cada. O GitHub recusa arquivos acima de 100 MB.
- A capa (poster) é a imagem que aparece antes do play. Sem ela, o espaço fica escuro até o vídeo começar.
- Os vídeos não tocam sozinhos; o visitante clica no play.
- Para usar outro nome de arquivo, troque o `src` correspondente no `index.html`.
- Se um vídeo de tela não tiver som, remova o áudio na exportação para reduzir o tamanho.

## Trocar o currículo

Substitua `assets/docs/curriculo-natan-sunelaitis.pdf` mantendo o mesmo nome. Os três botões de currículo apontam para esse arquivo.

## Imagem de prévia e favicon

- `assets/img/og.jpg` (1200 × 630) aparece quando o link é compartilhado no LinkedIn, WhatsApp etc. Pode ser trocada por outra do mesmo tamanho.
- `assets/img/favicon.svg`, `favicon-32.png` e `apple-touch-icon.png` são os ícones da aba e do celular.
- O LinkedIn guarda a prévia em cache. Depois de trocar a imagem, use o Post Inspector do LinkedIn para atualizar.

Se o endereço do site mudar, atualize as URLs `https://natansunelaitis.github.io/` nas tags `og:` e `twitter:` e no `canonical`, no topo do `index.html`.

## Cores e fontes

As cores ficam nas variáveis no topo do `css/styles.css` (`--teal`, `--ink`, `--bg`, `--accent`, `--line`, `--muted`, `--ink-2`). As fontes Bricolage Grotesque e Inter vêm do Google Fonts, pelo `<link>` no `index.html`.

## Publicar uma alteração

```
git add .
git commit -m "Descreva a alteração"
git push
```

O GitHub Pages atualiza o site em um ou dois minutos.
