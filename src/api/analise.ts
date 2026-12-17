import { request } from "./client";

/** Decisão do veredito calculada pela API (EstrategiaVeredito). */
export type Decisao = "APROVADO" | "REVISAR" | "BLOQUEADO";

export interface AchadoAnalise {
  teste: string;
  categoria: string;
  severidade: string;
  tecnica: string | null;
  descricao: string;
  evidencia: string;
}

/**
 * Resposta de POST /sandbox/analises, POST /sandbox/repositorio/deep-scan
 * e GET /sandbox/analises/{id} (AnaliseJobResponseDTO).
 *
 * veredito e justificativaVeredito só vêm preenchidos quando a análise
 * terminou (status CONCLUIDO ou REJEITADO).
 */
export interface ResultadoAnalise {
  analiseId: number;
  status: string;
  ameacaDetectada: boolean;
  severidade: string | null;
  veredito: Decisao | null;
  justificativaVeredito: string | null;
  resumo: string;
  achados: AchadoAnalise[];
}

/**
 * Resultado de uma análise do próprio usuário. A API responde 404 para
 * análises de outros usuários e para deep-scans, que não têm dono.
 */
export function buscarResultadoAnalise(id: string): Promise<ResultadoAnalise> {
  return request<ResultadoAnalise>(`/sandbox/analises/${id}`);
}
