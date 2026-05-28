export interface FeedbackData {
  schoolName: string;
  tripDate: string;
  destination: string;
  gradeLevel: string;
  planningRating: string;
  teamRating: string;
  pedagogicalRating: string;
  safetyRating: string;
  npsScore: number | null;
  comments: string;
  facilitiesRating: string;
  foodRating: string;
  monitorsRating: string;
  contactName: string;
  contactEmail: string;
  contactWhatsapp: string;
  contactDob: string;
  contactSubject: string;
}

export const INITIAL_DATA: FeedbackData = {
  schoolName: '',
  tripDate: new Date().toISOString().split('T')[0],
  destination: '',
  gradeLevel: '',
  planningRating: '',
  teamRating: '',
  pedagogicalRating: '',
  safetyRating: '',
  npsScore: null,
  comments: '',
  facilitiesRating: '',
  foodRating: '',
  monitorsRating: '',
  contactName: '',
  contactEmail: '',
  contactWhatsapp: '',
  contactDob: '',
  contactSubject: ''
};

export const OPTIONS = {
  planning: ["EXCELENTE", "BOM", "REGULAR", "RUIM", "NÃO SE APLICA"],
  team: ["SIM, SUPEROU AS EXPECTATIVAS", "SIM, ATENDEU PLENAMENTE", "PARCIALMENTE", "NÃO"],
  pedagogical: ["SIM, PLENAMENTE", "EM SUA MAIOR PARTE", "PARCIALMENTE", "NÃO"],
  safety: ["SIM, TOTALMENTE", "SIM, EM SUA MAIOR PARTE", "PARCIALMENTE", "NÃO"],
  facilities: ["SIM, PLENAMENTE", "EM SUA MAIOR PARTE", "PARCIALMENTE", "NÃO"],
  food: ["EXCELENTE, SUPEROU AS EXPECTATIVAS", "BOM, ATENDEU PLENAMENTE", "REGULAR", "RUIM", "NÃO SE APLICA"],
  monitors: ["SIM, FORAM EXCEPCIONAIS", "SIM, MUITO BONS", "RAZOÁVEIS", "NÃO"]
};