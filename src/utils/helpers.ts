// utils/helpers.ts

// Simple ID generator
export const generateId = (): string => {
  return Date.now().toString();
};

// Format timestamp to readable date
export const formatDate = (timestamp: string): string => {
  const date = new Date(timestamp);
  return `${date.getDate()}/${date.getMonth() + 1}/${date.getFullYear()} ${
    date.getHours()
  }:${String(date.getMinutes()).padStart(2, "0")}`;
};

// Convert status into readable label
export const getStatusLabel = (status: "pending" | "in-progress" | "resolved"): string => {
  switch (status) {
    case "pending":
      return "🟡 Pending";
    case "in-progress":
      return "🟠 In Progress";
    case "resolved":
      return "🟢 Resolved";
    default:
      return "⚪ Unknown";
  }
};
