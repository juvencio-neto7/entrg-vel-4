import { useState } from 'react';

// ANTES (problema): o estado "nome" vive dentro do filho CampoNome.
// O irmão Saudacao não tem como acessar esse valor.

function CampoNome() {
  const [nome, setNome] = useState(''); // estado preso aqui dentro

  return (
    <input
      value={nome}
      onChange={(e) => setNome(e.target.value)}
      placeholder="Digite seu nome"
    />
  );
}

function Saudacao() {
  // ❌ Não existe "nome" aqui. Os irmãos não se comunicam diretamente.
  return <p>Olá, ???</p>;
}

export default function Pai() {
  return (
    <div>
      <CampoNome />
      <Saudacao />
    </div>
  );
}
