import { supabase, isSupabaseConfigured } from '../supabase';

export type FarmFlowScreenshotKey = 'HOME' | 'INTERACT' | 'SETTING';

export interface FarmFlowScreenshot {
  screenKey: FarmFlowScreenshotKey;
  imageUrl: string;
  description?: string;
  altText?: string;
}

const isFarmFlowScreenshotKey = (key: string): key is FarmFlowScreenshotKey =>
  key === 'HOME' || key === 'INTERACT' || key === 'SETTING';

export const fetchFarmFlowScreenshots = async (): Promise<FarmFlowScreenshot[]> => {
  if (!isSupabaseConfigured || !supabase) {
    throw new Error('Supabase is not configured. Configure it to load FarmFlow screenshots.');
  }

  const { data, error } = await supabase
    .from('farmflow_screenshots')
    .select('screen_key, storage_path, description, alt_text')
    .eq('is_active', true)
    .order('screen_key', { ascending: true });

  if (error) {
    throw new Error(`Failed to load FarmFlow screenshots: ${error.message}`);
  }

  return data.map((row) => {
    if (!isFarmFlowScreenshotKey(row.screen_key)) {
      throw new Error(`Unsupported FarmFlow screenshot key: ${row.screen_key}`);
    }

    const { data: image } = supabase.storage
      .from('farmflow-assets')
      .getPublicUrl(row.storage_path);

    return {
      screenKey: row.screen_key,
      imageUrl: image.publicUrl,
      description: row.description || undefined,
      altText: row.alt_text || undefined,
    };
  });
};
