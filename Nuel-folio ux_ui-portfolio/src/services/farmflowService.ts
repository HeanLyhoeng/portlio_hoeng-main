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

const defaultGithubRepo = 'HeanLyhoeng/FarmFlow-Releases';

const githubRepo =
  import.meta.env.VITE_FARMFLOW_GITHUB_REPO?.trim() || defaultGithubRepo;

const githubApiHeaders = {
  Accept: 'application/vnd.github+json',
} as const;

export const farmFlowLatestReleasePageUrl = `https://github.com/${githubRepo}/releases/latest`;

export interface FarmFlowRelease {
  version: string;
  tagName: string;
  publishedAt: string;
  formattedDate: string;
  improvements: string[];
  fixes: string[];
  downloadUrl?: string;
  downloadFileName?: string;
  downloadSizeBytes?: number;
  downloadSizeLabel?: string;
  downloadCount?: number;
}

type GitHubReleaseAsset = {
  name: string;
  browser_download_url: string;
  size: number;
  download_count: number;
};

type GitHubReleaseResponse = {
  tag_name: string;
  published_at: string;
  body: string | null;
  assets: GitHubReleaseAsset[];
};

const stripListMarker = (line: string): string =>
  line.trim().replace(/^[-*•]\s*/, '').replace(/^\d+\.\s*/, '').trim();

const classifyReleaseItem = (
  item: string,
  section: 'improvements' | 'fixes' | null
): 'improvements' | 'fixes' => {
  if (section === 'improvements') return 'improvements';
  if (section === 'fixes') return 'fixes';
  if (/^fix(ed)?\b/i.test(item)) return 'fixes';
  if (/^improve(d)?\b/i.test(item) || /^new\b/i.test(item)) return 'improvements';
  return 'improvements';
};

export const parseFarmFlowReleaseBody = (
  body: string | null
): { improvements: string[]; fixes: string[] } => {
  const improvements: string[] = [];
  const fixes: string[] = [];

  if (!body?.trim()) {
    return { improvements, fixes };
  }

  let section: 'improvements' | 'fixes' | null = null;

  for (const rawLine of body.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line) continue;

    if (/^#+\s*improvements?\b/i.test(line) || /^improvements?\s*[:：]?$/i.test(line)) {
      section = 'improvements';
      continue;
    }
    if (/^#+\s*fixes?\b/i.test(line) || /^fixes?\s*[:：]?$/i.test(line)) {
      section = 'fixes';
      continue;
    }

    const isBullet = /^[-*•]/.test(line) || /^\d+\.\s+/.test(line);
    if (!isBullet && section === null) continue;

    const item = stripListMarker(line);
    if (!item) continue;

    const bucket = classifyReleaseItem(item, section);
    if (bucket === 'fixes') fixes.push(item);
    else improvements.push(item);
  }

  return { improvements, fixes };
};

const pickWindowsInstaller = (
  assets: GitHubReleaseAsset[]
): GitHubReleaseAsset | undefined => {
  const exe = assets.find((asset) => /\.exe$/i.test(asset.name));
  if (exe) return exe;

  return assets.find(
    (asset) => !/\.(txt|json|sig)$/i.test(asset.name) && asset.browser_download_url
  );
};

const formatReleaseDate = (isoDate: string): string =>
  new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(isoDate));

const displayVersion = (tagName: string): string => tagName.replace(/^v/i, '');

const formatInstallerSize = (bytes: number): string =>
  `${(bytes / 1048576).toFixed(0)} MB`;

const mapGithubRelease = (release: GitHubReleaseResponse): FarmFlowRelease => {
  const { improvements, fixes } = parseFarmFlowReleaseBody(release.body);
  const installer = pickWindowsInstaller(release.assets ?? []);

  return {
    tagName: release.tag_name,
    version: displayVersion(release.tag_name),
    publishedAt: release.published_at,
    formattedDate: formatReleaseDate(release.published_at),
    improvements,
    fixes,
    downloadUrl: installer?.browser_download_url,
    downloadFileName: installer?.name,
    downloadSizeBytes: installer?.size,
    downloadSizeLabel: installer?.size != null ? formatInstallerSize(installer.size) : undefined,
    downloadCount: installer?.download_count,
  };
};

export const fetchFarmFlowLatestRelease = async (): Promise<FarmFlowRelease | null> => {
  const response = await fetch(
    `https://api.github.com/repos/${githubRepo}/releases/latest`,
    { headers: githubApiHeaders }
  );

  if (response.status === 404) return null;

  if (!response.ok) {
    throw new Error(
      `Failed to load latest FarmFlow release (${response.status}). Check VITE_FARMFLOW_GITHUB_REPO.`
    );
  }

  const data = (await response.json()) as GitHubReleaseResponse;
  return mapGithubRelease(data);
};

export const fetchFarmFlowReleases = async (): Promise<FarmFlowRelease[]> => {
  const response = await fetch(
    `https://api.github.com/repos/${githubRepo}/releases?per_page=30`,
    { headers: githubApiHeaders }
  );

  if (!response.ok) {
    throw new Error(
      `Failed to load FarmFlow releases (${response.status}). Check VITE_FARMFLOW_GITHUB_REPO.`
    );
  }

  const data = (await response.json()) as GitHubReleaseResponse[];

  return data.map(mapGithubRelease);
};
