// services/mockAI.ts

export const mockAIResponse = (userMessage: string): string => {
  // Simple mock logic
  if (userMessage.toLowerCase().includes("garbage")) {
    return "I understand you are reporting a garbage issue. Please provide location details.";
  }
  if (userMessage.toLowerCase().includes("road")) {
    return "Noted a road issue. Can you describe if it’s potholes, damage, or construction?";
  }
  if (userMessage.toLowerCase().includes("water")) {
    return "Water supply issue detected. Please mention if it’s leakage, shortage, or contamination.";
  }

  return `You said: "${userMessage}". Could you give me more details?`;
};
