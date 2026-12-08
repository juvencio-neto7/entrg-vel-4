import { useState } from 'react';

// DEPOIS (lifting state up): o estado sobe para o ancestral comum (Pai).
// - CampoNome recebe o valor e uma função para alterá-lo.
// - Saudacao recebe apenas o valor.
// Dados descem (props), eventos sobem (callbacks).

function CampoNome({ nome, onMudarNome }) {
  return (
    <div>
      <input
        value={nome}
        onChange={(e) => onMudarNome(e.target.value)}
        placeholder="Digite seu nome"
      />
    </div>
  );
}

function Saudacao({ nome }) {
  return <p>{nome ? `Olá, ${nome}!` : 'Digite um nome para ser saudado.'}</p>;
}

export default function Pai() {
  const [nome, setNome] = useState(''); // ✅ fonte única da verdade

  // Manipulação e validação no pai: remove números e limita o tamanho
  function mudarNome(valor) {
    const tratado = valor.replace(/[0-9]/g, '').slice(0, 30);
    setNome(tratado);
  }

  return (
    <div>
      <CampoNome nome={nome} onMudarNome={mudarNome} />
      <Saudacao nome={nome.trim()} />
    </div>
  );
}
