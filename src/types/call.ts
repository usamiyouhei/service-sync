export type CallType = "specialite" | "dessert";

export type Call = {
  id: string;
  type: CallType;
  createdAt: string;
};
