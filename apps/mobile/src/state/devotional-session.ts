import type { DevotionalStatus } from "@devotional/core";

type SessionPresentation = {
  actionLabel: string | null;
  body: string;
  eyebrow: string;
  title: string;
};

const presentationByStatus: Record<DevotionalStatus, SessionPresentation> = {
  not_started: {
    actionLabel: "Iniciar devocional",
    body: "Separe alguns minutos, silencie as distrações e comece sua leitura com atenção.",
    eyebrow: "Passo 1",
    title: "Prepare seu coração"
  },
  in_progress: {
    actionLabel: "Concluir devocional",
    body: "Depois da leitura e da reflexão, registre a conclusão para manter seu histórico local em dia.",
    eyebrow: "Passo 2",
    title: "Responda ao que foi lido"
  },
  completed: {
    actionLabel: null,
    body: "O devocional de hoje já foi concluído. Amanhã um novo conteúdo será exibido automaticamente.",
    eyebrow: "Concluído",
    title: "Seu progresso está salvo"
  }
};

export const getSessionPresentation = (status: DevotionalStatus): SessionPresentation =>
  presentationByStatus[status];
