import { FeedbackData } from '../types';

const SHEET_API_URL = 'https://script.google.com/macros/s/AKfycbxdy39-BX7gz97fw6eM9kWEQj-q4KFtw7nU4nhc4WILddtL4jEHVnPe8GGMg4wReNBo/exec'; 

export const IS_DEMO = SHEET_API_URL.includes('PLACEHOLDER');

export const submitToGoogleSheets = async (data: FeedbackData): Promise<boolean> => {
  if (IS_DEMO) {
    await new Promise(resolve => setTimeout(resolve, 1500));
    return true;
  }

  try {
    await fetch(SHEET_API_URL, {
      method: 'POST',
      body: JSON.stringify(data),
      mode: 'no-cors',
      headers: {
        'Content-Type': 'application/json',
      },
    });
    return true;
  } catch (error) {
    console.error("Erro ao enviar para planilha:", error);
    return false;
  }
};