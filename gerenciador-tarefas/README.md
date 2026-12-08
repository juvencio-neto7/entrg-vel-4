# Gerenciador de Tarefas — Lifting State Up e useEffect

## Como rodar

```bash
npm install
npm run dev
```

## Estrutura

```
parte1/
  Antes.jsx          # estado preso no filho (problema)
  Depois.jsx         # estado elevado para o pai (solução)
src/
  App.jsx            # Parte 2: pai, dono do estado + useEffect do título
  components/
    Formulario.jsx   # Filho 1: recebe a função onAdicionar
    Lista.jsx        # Filho 2: recebe o array de tarefas
    TempoNaPagina.jsx# Parte 3: setInterval com cleanup
```

## Parte 4 — Reflexão

### O que acontece se omitirmos o array de dependências do `useEffect`?

O efeito passa a rodar **depois de toda renderização** do componente, e não só na montagem ou quando algum valor muda. Existem três situações:

| Forma | Quando o efeito roda |
|---|---|
| `useEffect(fn)` (sem array) | Após **toda** renderização |
| `useEffect(fn, [])` | Só uma vez, após a montagem (cleanup na desmontagem) |
| `useEffect(fn, [a, b])` | Na montagem e sempre que `a` ou `b` mudarem |

Consequências de omitir o array:

- **Trabalho desnecessário:** no título da aba, o `document.title` seria reescrito a cada tecla digitada no formulário, mesmo sem a contagem mudar.
- **Loop infinito:** se o efeito chamar um `setState`, isso causa nova renderização, que roda o efeito de novo, que altera o estado de novo... e assim por diante.
- **Timers duplicados ou recriados:** no cronômetro, o intervalo seria destruído e recriado a cada segundo (já que cada `setSegundos` re-renderiza). Sem o cleanup, os intervalos se acumulariam e o contador aceleraria, causando vazamento de memória.

### Como funciona o fluxo de dados no lifting state up?

Quando dois componentes irmãos precisam do mesmo dado, o estado é movido para o **ancestral comum mais próximo**. Esse pai vira a **fonte única da verdade**.

- **Dados descem:** o pai passa valores via props (`tarefas` → `Lista`).
- **Eventos sobem:** o pai passa funções via props, e o filho as chama quando algo acontece (`Formulario` chama `onAdicionar(texto)`).

O ciclo completo neste projeto:

1. O usuário digita e envia o formulário.
2. `Formulario` valida o texto e chama `onAdicionar` (evento sobe).
3. `App` executa `setTarefas`, atualizando o estado.
4. O React re-renderiza o `App` e os filhos recebem as novas props.
5. `Lista` exibe o novo array (dado desce).
6. O `useEffect` do `App` percebe que `pendentes` mudou e atualiza o título da aba.

Os irmãos nunca falam diretamente entre si: toda comunicação passa pelo pai. Isso torna o fluxo **unidirecional** e previsível, pois existe um único lugar onde o dado pode mudar.
