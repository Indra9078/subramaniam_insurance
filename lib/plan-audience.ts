import type { Plan } from "@/lib/types";

export const audiences = ["individual", "family", "senior"] as const;
export type Audience = (typeof audiences)[number];

/**
 * Who each plan is for. Matched on the plan slug so no database change is
 * needed; plans not listed here count as suitable for everyone.
 */
const byslug: Record<string, Audience[]> = {
  "star-family-health-optima": ["family"],
  "star-comprehensive": ["individual", "family"],
  "star-super-star": ["individual", "family"],
  "star-health-assure": ["individual", "family"],
  "star-cardiac-care": ["individual"],
  "star-senior-citizens-red-carpet": ["senior", "individual", "family"],
  "star-young-star": ["individual", "family"],
  "star-women-care": ["individual", "family"],
  "star-health-premier": ["individual", "family"],
  "star-medi-classic": ["individual"],
  "star-arogya-sanjeevani": ["individual", "family"],
  "star-diabetes-safe": ["individual", "senior"],
  "star-hospital-cash": ["individual", "family"],
  "iffco-family-health": ["family"],
  "united-india-individual-health": ["individual"],
  "iffco-personal-accident": ["individual"],
  "lic-jeevan-akshay-vii": ["senior", "individual"],
  "tata-smart-pension-secure": ["senior", "individual"],
  "hdfc-pension-guaranteed": ["senior", "individual"],
  "lic-amritbaal": ["family"],
};

export function planAudiences(plan: Pick<Plan, "slug">): Audience[] {
  return byslug[plan.slug] ?? ["individual", "family"];
}
