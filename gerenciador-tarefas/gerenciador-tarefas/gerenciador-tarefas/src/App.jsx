import { useState, useEffect } from 'react';
import Formulario from './components/Formulario.jsx';
import Lista from './components/Lista.jsx';
import TempoNaPagina from './components/TempoNaPagina.jsx';

// Componente PAI: é o "dono" do estado.
// Os dados descem via props (tarefas -> Lista)
// e os eventos sobem via callbacks (adicionarTarefa <- Formulario).
export default function App() {
  const [tarefas, setTarefas] = useState([]);

  // Funções que alteram o estado ficam no pai e são passadas para os filhos.
  function adicionarTarefa(texto) {
    const nova = { id: crypto.randomUUID(), texto, concluida: false };
    setTarefas((anteriores) => [...anteriores, nova]);
  }

  function alternarTarefa(id) {
    setTarefas((anteriores) =>
      anteriores.map((t) => (t.id === id ? { ...t, concluida: !t.concluida } : t))
    );
  }

  function removerTarefa(id) {
    setTarefas((anteriores) => anteriores.filter((t) => t.id !== id));
  }

  const pendentes = tarefas.filter((t) => !t.concluida).length;

  // Sincronização com um sistema externo: o título da aba do navegador.
  // Roda sempre que "pendentes" mudar.
  useEffect(() => {
    if (pendentes === 0) {
      document.title = 'Nenhuma tarefa pendente';
    } else {
      document.title = `${pendentes} ${pendentes === 1 ? 'tarefa pendente' : 'tarefas pendentes'}`;
    }
  }, [pendentes]);

  return (
    <main className="app">
      <header className="cabecalho">
        <h1>Minhas tarefas</h1>
        <p className="resumo">
          {pendentes} de {tarefas.length} pendentes
        </p>
      </header>

      <Formulario onAdicionar={adicionarTarefa} />
      <Lista tarefas={tarefas} onAlternar={alternarTarefa} onRemover={removerTarefa} />

      <footer className="rodape">
        <TempoNaPagina />
      </footer>
    </main>
  );
}
