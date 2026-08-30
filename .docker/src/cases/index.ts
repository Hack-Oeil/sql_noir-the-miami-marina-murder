import { Case } from "../types";
import { Search } from "lucide-react";
import miamiMarinaMurderCase from "./case-003";

// Export all cases for Case 003 Challenge
export const cases: Record<string, Case[]> = {
  intermediate: [miamiMarinaMurderCase],
};

// Export categories with metadata
export const categories = [
  {
    id: "intermediate",
    title: "Affaire 003 / Case 003",
    icon: Search,
    requiredXP: 0,
    description:
      "Affaire #003 : The Miami Marina Murder - Enquêtez sur le meurtre à Coral Bay Marina.",
  },
];

// Export individual cases for direct imports
export {
  miamiMarinaMurderCase,
};
