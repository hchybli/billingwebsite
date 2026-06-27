import type { LucideIcon } from "lucide-react";

export type CompanyValue = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export type CompanyStat = {
  value: string;
  label: string;
};

export type TeamMember = {
  id: string;
  name: string;
  role: string;
  initials: string;
};

export type OpenRole = {
  id: string;
  title: string;
  department: string;
  location: string;
  type: string;
  summary: string;
  responsibilities: string[];
};

export type DemoFormField = {
  name: string;
  practiceName: string;
  email: string;
  phone: string;
  locations: string;
  pms: string;
  message: string;
};

export type ContactExpectation = {
  title: string;
  description: string;
};
