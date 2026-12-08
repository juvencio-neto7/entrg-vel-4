import { useState, useEffect } from 'react';

function formatar(totalSegundos) {
  const min = String(Math.floor(totalSegundos / 60)).padStart(2, '0');
  const seg = String(totalSegundos % 60).padStart(2, '0');
  return `${min}:${seg}`;
}

// Parte 3: conta quanto tempo a página está aberta.
export default function TempoNaPagina() {
  const [segundos, setSegundos] = useState(0);

  useEffect(() => {
    // Cria o timer UMA vez, quando o componente monta (array vazio).
    const id = setInterval(() => {
      // Forma funcional: usa sempre o valor mais recente,
      // sem precisar colocar "segundos" nas dependências.
      setSegundos((s) => s + 1);
    }, 1000);

    // Cleanup: roda quando o componente desmonta.
    // Sem isso, o intervalo continuaria rodando (vazamento de memória).
    return () => clearInterval(id);
  }, []);

  return <p className="tempo">Página aberta há {formatar(segundos)}</p>;
}
