export type ClaimStatus = "Paid" | "Pending" | "Submitted" | "Rejected";

export const statusStyles: Record<
  ClaimStatus,
  { badge: string; dot: string; label: string }
> = {
  Paid: {
    badge: "bg-primary-muted text-primary",
    dot: "bg-primary",
    label: "Paid",
  },
  Pending: {
    badge: "bg-[#F5F0E8] text-[#8A6D3B]",
    dot: "bg-[#8A6D3B]",
    label: "Pending",
  },
  Submitted: {
    badge: "bg-[#EEF2FF] text-[#3D5A80]",
    dot: "bg-[#3D5A80]",
    label: "Submitted",
  },
  Rejected: {
    badge: "bg-[#FDEEEE] text-[#9B3A3A]",
    dot: "bg-[#9B3A3A]",
    label: "Rejected",
  },
};

export type ProgressStep = {
  id: string;
  label: string;
};
