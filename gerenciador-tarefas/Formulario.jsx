import { useState } from 'react';

// Filho 1: recebe a FUNÇÃO via props.
// O texto digitado é estado local, pois só interessa a este componente.
export default function Formulario({ onAdicionar }) {
  const [texto, setTexto] = useState('');
  const [erro, setErro] = useState('');

  function handleSubmit(evento) {
    evento.preventDefault();
    const limpo = texto.trim();

    // Validação dos dados antes de "subir" o evento para o pai
    if (limpo.length < 3) {
      setErro('Escreva pelo menos 3 caracteres.');
      return;
    }

    onAdicionar(limpo); // evento sobe para o App
    setTexto('');
    setErro('');
  }

  return (
    <form className="formulario" onSubmit={handleSubmit}>
      <label htmlFor="nova-tarefa">Nova tarefa</label>
      <div className="linha">
        <input
          id="nova-tarefa"
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          placeholder="Ex.: estudar useEffect"
          aria-invalid={Boolean(erro)}
          aria-describedby={erro ? 'erro-tarefa' : undefined}
        />
        <button type="submit">Adicionar</button>
      </div>
      {erro && <p id="erro-tarefa" className="erro">{erro}</p>}
    </form>
  );
}
