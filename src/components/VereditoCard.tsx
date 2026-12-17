import type { Decisao } from '../api/analise';

interface VereditoCardProps {
  decisao: Decisao;
  justificativa: string | null;
}

const APARENCIA: Record<Decisao, { cor: string; explicacao: string }> = {
  BLOQUEADO: {
    cor: 'border-red-500 text-red-500',
    explicacao: 'O arquivo foi barrado automaticamente. Numa pipeline de CI/CD, o merge ou o deploy não deve seguir.',
  },
  REVISAR: {
    cor: 'border-yellow-400 text-yellow-400',
    explicacao: 'Há indícios de ameaça: um analista SOC deve avaliar o arquivo antes de liberá-lo.',
  },
  APROVADO: {
    cor: 'border-wl-lime text-wl-lime',
    explicacao: 'Nada que justifique ação: o arquivo segue o fluxo normal.',
  },
};

export function VereditoCard({ decisao, justificativa }: VereditoCardProps) {
  const { cor, explicacao } = APARENCIA[decisao];

  return (
    <section className={`bg-wl-surface p-6 border-l-4 ${cor}`} aria-label="Veredito da análise">
      <div className="flex flex-wrap items-baseline justify-between gap-3 mb-2">
        <h2 className="font-orbitron text-xl uppercase">Veredito</h2>
        <span className={`px-3 py-1 border-2 font-orbitron font-bold uppercase ${cor}`}>{decisao}</span>
      </div>
      <p className="text-gray-300 font-sans leading-relaxed">{explicacao}</p>
      {justificativa && (
        <p className="text-gray-400 font-tech text-lg mt-2">{justificativa}</p>
      )}
    </section>
  );
}
