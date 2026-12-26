/**
 * Pricing Service
 *
 * Reads plans and their features from the plans, plan_features and features tables.
 */

import { supabase } from '../supabase';

export interface PlanFeature {
  value: string;
  feature: {
    name: string;
    category: string | null;
  } | null;
}

export interface Plan {
  id: number;
  name: string;
  price: number;
  description: string | null;
  plan_features: PlanFeature[];
}

export const fetchPlans = async (): Promise<Plan[]> => {
  if (!supabase) throw new Error('Supabase is not configured');

  const { data, error } = await supabase
    .from('plans')
    .select(`
      id, name, price, description,
      plan_features (
        value,
        feature:features ( name, category )
      )
    `)
    .order('price', { ascending: true });

  if (error) throw error;
  return data ?? [];
};
