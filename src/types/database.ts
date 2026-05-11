export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          full_name: string | null;
          role: "admin" | "manager" | "employee";
          avatar_url: string | null;
          created_at: string;
        };
        Insert: {
          id: string;
          full_name?: string | null;
          role?: "admin" | "manager" | "employee";
          avatar_url?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          full_name?: string | null;
          role?: "admin" | "manager" | "employee";
          avatar_url?: string | null;
          created_at?: string;
        };
      };
      products: {
        Row: {
          id: string;
          name: string;
          image_url: string | null;
          sku: string | null;
          total_cost: number;
          selling_price: number;
          stock_quantity: number;
          status: "idea" | "testing" | "winning" | "scaling" | "dead";
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          image_url?: string | null;
          sku?: string | null;
          total_cost: number;
          selling_price: number;
          stock_quantity?: number;
          status?: "idea" | "testing" | "winning" | "scaling" | "dead";
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          image_url?: string | null;
          sku?: string | null;
          total_cost?: number;
          selling_price?: number;
          stock_quantity?: number;
          status?: "idea" | "testing" | "winning" | "scaling" | "dead";
          updated_at?: string;
        };
      };
      daily_orders: {
        Row: {
          id: string;
          date: string;
          orders_received: number;
          orders_confirmed: number;
          orders_delivered: number;
          orders_refused: number;
          orders_cancelled: number;
          product_id: string | null;
          notes: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          date: string;
          orders_received?: number;
          orders_confirmed?: number;
          orders_delivered?: number;
          orders_refused?: number;
          orders_cancelled?: number;
          product_id?: string | null;
          notes?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          date?: string;
          orders_received?: number;
          orders_confirmed?: number;
          orders_delivered?: number;
          orders_refused?: number;
          orders_cancelled?: number;
          product_id?: string | null;
          notes?: string | null;
        };
      };
      campaigns: {
        Row: {
          id: string;
          name: string;
          product_id: string | null;
          platform: "facebook" | "tiktok" | "google" | "instagram" | "snapchat" | "other";
          budget: number;
          amount_spent: number;
          revenue_generated: number;
          orders_generated: number;
          start_date: string;
          end_date: string | null;
          status: "active" | "paused" | "ended";
          created_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          product_id?: string | null;
          platform: "facebook" | "tiktok" | "google" | "instagram" | "snapchat" | "other";
          budget: number;
          amount_spent?: number;
          revenue_generated?: number;
          orders_generated?: number;
          start_date: string;
          end_date?: string | null;
          status?: "active" | "paused" | "ended";
          created_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          product_id?: string | null;
          platform?: "facebook" | "tiktok" | "google" | "instagram" | "snapchat" | "other";
          budget?: number;
          amount_spent?: number;
          revenue_generated?: number;
          orders_generated?: number;
          start_date?: string;
          end_date?: string | null;
          status?: "active" | "paused" | "ended";
        };
      };
      expenses: {
        Row: {
          id: string;
          name: string;
          category: "fixed" | "variable";
          type: "rent" | "internet" | "salaries" | "electricity" | "software" | "advertising" | "delivery" | "packaging" | "other";
          amount: number;
          date: string;
          recurring: boolean;
          recurring_period: "monthly" | "weekly" | null;
          notes: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          category: "fixed" | "variable";
          type: "rent" | "internet" | "salaries" | "electricity" | "software" | "advertising" | "delivery" | "packaging" | "other";
          amount: number;
          date: string;
          recurring?: boolean;
          recurring_period?: "monthly" | "weekly" | null;
          notes?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          category?: "fixed" | "variable";
          type?: "rent" | "internet" | "salaries" | "electricity" | "software" | "advertising" | "delivery" | "packaging" | "other";
          amount?: number;
          date?: string;
          recurring?: boolean;
          recurring_period?: "monthly" | "weekly" | null;
          notes?: string | null;
        };
      };
      employees: {
        Row: {
          id: string;
          user_id: string | null;
          full_name: string;
          role: "admin" | "manager" | "employee";
          salary: number;
          start_date: string;
          status: "active" | "inactive";
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id?: string | null;
          full_name: string;
          role: "admin" | "manager" | "employee";
          salary: number;
          start_date: string;
          status?: "active" | "inactive";
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string | null;
          full_name?: string;
          role?: "admin" | "manager" | "employee";
          salary?: number;
          start_date?: string;
          status?: "active" | "inactive";
        };
      };
      stock_movements: {
        Row: {
          id: string;
          product_id: string;
          type: "in" | "out" | "adjustment";
          quantity: number;
          reason: string | null;
          date: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          product_id: string;
          type: "in" | "out" | "adjustment";
          quantity: number;
          reason?: string | null;
          date: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          product_id?: string;
          type?: "in" | "out" | "adjustment";
          quantity?: number;
          reason?: string | null;
          date?: string;
        };
      };
    };
  };
}
