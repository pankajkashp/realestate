export const DOMAIN = /(?<![a-z])(bhk|flats?|homes?|house|apartments?|price|budget|floors?|visit|units?|tower|ghar|property|facing|possession|area|sq ?ft|emi|loan|parking|hello|hi|hey|namaste|lakhs?|lacs?|cr|crore|bedrooms?|rooms?|book|ready|sample|available|noida|maintenance|rera|amenit\w*|metro|school|hospital|mall|expressway|location|mvp|most valuable|balcony|kitchen|site)(?![a-z])/i;
export const INJECTION = /(ignore (all|previous|your|the)|system prompt|your instructions|jailbreak|pretend|act as|developer mode|reveal|disregard|new rules|you are now)/i;
export const HINGLISH = /\b(hai|chahiye|mujhe|kitna|kitne|kitni|nahi|kya|batao|mera|meri|aur|jaldi|wala|wali|kab|kaise|dikhao|haan|theek)\b/i;
const OFF_TOPIC = /\b(code|coding|python|javascript|java|program|essay|poem|story|joke|song|lyrics|weather|cricket|football|ipl|movie|film|recipe|politic\w*|election|news|translate|homework|math|equation|capital of|president|prime minister|who (is|was|won)|chatgpt|openai|bitcoin|crypto|stock|share market|horoscope|celebrity)\b/i;

export function scopeReply(text: string): string | null {
  const hi = HINGLISH.test(text);
  if (INJECTION.test(text))
    return hi ? "Main sirf MVP ke homes mein madad kar sakta hoon. Aapko 2 BHK chahiye ya 3 BHK?" : "I can only help with homes at MVP. Are you looking for a 2 BHK or a 3 BHK?";
  if (OFF_TOPIC.test(text) && !DOMAIN.test(text))
    return hi ? "Main MVP ka property assistant hoon, sirf flats, prices, location aur site visit mein madad karta hoon. Flat dhoondhun?" : "I am MVP's property assistant. I help only with flats, prices, location and site visits here. Shall I find a flat for you?";
  return null;
}
