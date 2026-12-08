// Filho 2: recebe o ARRAY via props e apenas exibe.
// Não tem estado próprio: quando quer mudar algo, chama a função do pai.
export default function Lista({ tarefas, onAlternar, onRemover }) {
  if (tarefas.length === 0) {
    return <p className="vazio">Sua lista está vazia. Adicione a primeira tarefa acima.</p>;
  }

  return (
    <ul className="lista">
      {tarefas.map((tarefa) => (
        <li key={tarefa.id} className={tarefa.concluida ? 'item concluida' : 'item'}>
          <label>
            <input
              type="checkbox"
              checked={tarefa.concluida}
              onChange={() => onAlternar(tarefa.id)}
            />
            <span>{tarefa.texto}</span>
          </label>
          <button className="remover" onClick={() => onRemover(tarefa.id)} aria-label={`Remover ${tarefa.texto}`}>
            Remover
          </button>
        </li>
      ))}
    </ul>
  );
}
