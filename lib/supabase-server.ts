import { createClient } from '@supabase/supabase-js';
import { ReferenceProject } from './types';

export function getSupabaseAdmin() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) {
    throw new Error('Supabase environment variables are not configured');
  }
  return createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

export async function getPublishedReferences(): Promise<ReferenceProject[]> {
  try {
    const supabase = getSupabaseAdmin();
    const { data, error } = await supabase
      .from('reference_projects')
      .select('id, title, location, category, description, image_url, image_alt, completed_at')
      .eq('published', true)
      .order('sort_order', { ascending: true })
      .order('completed_at', { ascending: false, nullsFirst: false });
    if (error) throw error;
    return (data ?? []) as ReferenceProject[];
  } catch {
    return [];
  }
}
