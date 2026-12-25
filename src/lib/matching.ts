import type { WorkOpportunity } from "@/lib/demo-store";

export interface OpportunityMatch {
  work: WorkOpportunity;
  matchPercent: number;
  matchingSkills: string[];
}

const normalize = (value: string) => value.trim().toLocaleLowerCase("en-IN");

function overlaps(skill: string, requirement: string): boolean {
  const normalizedSkill = normalize(skill);
  const normalizedRequirement = normalize(requirement);
  return normalizedSkill === normalizedRequirement || normalizedSkill.includes(normalizedRequirement) || normalizedRequirement.includes(normalizedSkill);
}

export function rankOpportunities(skills: string[], works: WorkOpportunity[]): OpportunityMatch[] {
  return works
    .map((work) => {
      const searchableText = normalize([work.title, work.description, ...work.requiredSkills].join(" "));
      const matchingSkills = skills.filter((skill) => {
        const normalizedSkill = normalize(skill);
        if (!normalizedSkill) return false;
        if (searchableText.includes(normalizedSkill)) return true;
        return normalizedSkill.split(/\s+/).some((word) => word.length > 3 && searchableText.includes(word));
      });
      const matchedRequirements = work.requiredSkills.filter((requirement) => skills.some((skill) => overlaps(skill, requirement)));
      const matchPercent = work.requiredSkills.length === 0
        ? 0
        : Math.min(100, Math.round((matchedRequirements.length / work.requiredSkills.length) * 100));
      return { work, matchPercent, matchingSkills };
    })
    .filter((match) => match.matchPercent > 0)
    .sort((left, right) => right.matchPercent - left.matchPercent);
}