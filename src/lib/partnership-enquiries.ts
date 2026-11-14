/**
 * OMNiGRC Partnership Enquiries Data Model & Validation Types
 */

export type PartnershipType =
  | "Consulting & Advisory Partner"
  | "Technology & Integration Partner"
  | "Reseller / Channel Partner"
  | "MSSP & Security Partner"
  | "Other";

export const PARTNERSHIP_TYPES: PartnershipType[] = [
  "Consulting & Advisory Partner",
  "Technology & Integration Partner",
  "Reseller / Channel Partner",
  "MSSP & Security Partner",
  "Other"
];

export type CustomerBaseRange =
  | "1–10"
  | "11–50"
  | "51–200"
  | "200+";

export const CUSTOMER_BASE_RANGES: CustomerBaseRange[] = [
  "1–10",
  "11–50",
  "51–200",
  "200+"
];

export interface PartnershipEnquiry {
  id?: string;
  full_name: string;
  business_email: string;
  company_name: string;
  job_title: string;
  country: string;
  partnership_type: string;
  company_website?: string | null;
  customer_base?: string | null;
  partnership_interest?: string | null;
  additional_message?: string | null;
  status?: "NEW" | "IN_REVIEW" | "CONTACTED" | "QUALIFIED" | "CLOSED";
  // Campaign Attribution
  utm_source?: string | null;
  utm_medium?: string | null;
  utm_campaign?: string | null;
  utm_term?: string | null;
  utm_content?: string | null;
  gclid?: string | null;
  created_at?: string;
  updated_at?: string;
}

export interface CreatePartnershipEnquiryPayload {
  full_name: string;
  business_email: string;
  company_name: string;
  job_title: string;
  country: string;
  partnership_type: string;
  company_website?: string;
  customer_base?: string;
  partnership_interest?: string;
  additional_message?: string;
  // Honeypot spam defense
  hp_field?: string;
  // Attribution parameters
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_term?: string;
  utm_content?: string;
  gclid?: string;
}

