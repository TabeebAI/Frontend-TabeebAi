export interface User {
  id: string;
  name: string;
  email: string;
  role: "admin" | "owner" | "delivery" | "support";
}

export interface Order {
  id: string;
  status: "pending" | "shipped" | "delivered" | "cancelled";
}
