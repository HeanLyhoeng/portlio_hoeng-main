import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Activity,
  Archive,
  ArrowDown,
  ArrowLeftRight,
  ArrowRight,
  Bug,
  ChevronDown,
  CirclePlay,
  CircleHelp,
  Download,
  Sparkles,
  Layers3,
  LayoutDashboard,
  Monitor,
  PanelsTopLeft,
  Search,
  ShieldCheck,
  Smartphone,
  Tags,
  X,
  Workflow,
} from 'lucide-react';
import {
  fetchSoftwareProducts,
  SoftwareProduct,
} from '../Nuel-folio ux_ui-portfolio/src/services/softwareService';
import {
  farmFlowLatestReleasePageUrl,
  fetchFarmFlowLatestRelease,
  fetchFarmFlowReleases,
  fetchFarmFlowScreenshots,
  FarmFlowRelease,
  FarmFlowScreenshot,
} from '../Nuel-folio ux_ui-portfolio/src/services/farmflowService';
import { FarmFlowUserGuide } from './FarmFlowUserGuide';

type PreviewTab = 'HOME' | 'INTERACT' | 'SETTING';

const previewTabs: { id: PreviewTab; description: string }[] = [
  {
    id: 'HOME',
    description: 'An account organization, device management, and archive workspace.',
  },
  {
    id: 'INTERACT',
    description: 'Content publishing configuration and activity monitoring.',
  },
  {
    id: 'SETTING',
    description: 'Application configuration and supported settings, as available in the release.',
  },
];

const features = [
  {
    title: 'Account Management',
    description: 'Keep authorized business accounts together in one workspace.',
    icon: LayoutDashboard,
  },
  {
    title: 'Android Device Management',
    description: 'Manage Android devices as part of supported FarmFlow workflows.',
    icon: Smartphone,
  },
  {
    title: 'Emulator Management',
    description: 'Organize emulator workflows alongside supported devices.',
    icon: Monitor,
  },
  {
    title: 'Account Backup & Archive',
    description: 'Use account backup and archive tools from the workspace.',
    icon: Archive,
  },
  {
    title: 'Account Categories & Organization',
    description: 'Group and organize accounts with account categories.',
    icon: Tags,
  },
  {
    title: 'Reel, Image & Video Publishing',
    description: 'Manage publishing for Reels, images, and video content.',
    icon: CirclePlay,
  },
  {
    title: 'Workflow Configuration',
    description: 'Configure content workflows for your day-to-day work.',
    icon: Workflow,
  },
  {
    title: 'Real-Time Activity Monitoring',
    description: 'Monitor activity and task progress in real time.',
    icon: Activity,
  },
  {
    title: 'Account Import & Export',
    description: 'Import and export account information for your workspace.',
    icon: ArrowLeftRight,
  },
  {
    title: 'Search & Filtering',
    description: 'Find and filter account information with search tools.',
    icon: Search,
  },
  {
    title: 'Secure Credential Display',
    description: 'Access the credential display capability described in the product listing.',
    icon: ShieldCheck,
  },
  {
    title: 'Professional Desktop Interface',
    description: 'Work in a compact desktop interface with window and fullscreen layouts.',
    icon: PanelsTopLeft,
  },
];

const questions = [
  {
    question: 'What is FarmFlow?',
    answer:
      'FarmFlow is an all-in-one desktop productivity solution for digital creators and online businesses.',
  },
  {
    question: 'Which operating systems does FarmFlow support?',
    answer:
      'The active product listing specifies Windows PC. Check the released installer for final system requirements and compatibility details.',
  },
  {
    question: 'How does the FarmFlow license work?',
    answer:
      'Available license terms and prices are shown above from active FarmFlow products. Contact support to discuss a purchase; online activation is not offered on this page.',
  },
  {
    question: 'Can I try FarmFlow before purchasing?',
    answer:
      'If an active FarmFlow Trial plan is listed in pricing, contact support to request it. Trial availability depends on the current active product listing.',
  },
  {
    question: 'Which devices are supported?',
    answer:
      'The active product listing describes a compatible Android device or emulator for supported workflows. Specific model and version compatibility is not listed.',
  },
  {
    question: 'How can I contact technical support?',
    answer:
      'Contact the FarmFlow team on Telegram using the support link on this page.',
  },
];

const installerUrl = import.meta.env.VITE_FARMFLOW_INSTALLER_URL?.trim();

const getSafeInstallerUrl = (): string | undefined => {
  if (!installerUrl) return undefined;

  try {
    const url = new URL(installerUrl);
    if (url.protocol === 'https:') return url.toString();
  } catch (error) {
    console.error('Invalid FarmFlow installer URL:', error);
  }

  if (!installerUrl.startsWith('https://')) {
    console.error('FarmFlow installer URL must use HTTPS.');
  }
  return undefined;
};

const safeInstallerUrl = getSafeInstallerUrl();

const scrollToSection = (id: string) => {
  const element = document.getElementById(id);
  if (!element) return;

  const headerOffset = 96;
  const top = element.getBoundingClientRect().top + window.scrollY - headerOffset;
  window.scrollTo({ top, behavior: 'smooth' });
};

export const FarmFlow: React.FC = () => {
  const [products, setProducts] = useState<SoftwareProduct[]>([]);
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [productError, setProductError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<PreviewTab>('HOME');
  const [screenshots, setScreenshots] = useState<Partial<Record<PreviewTab, FarmFlowScreenshot>>>({});
  const [loadingScreenshots, setLoadingScreenshots] = useState(true);
  const [screenshotError, setScreenshotError] = useState<string | null>(null);
  const [failedImages, setFailedImages] = useState<Set<PreviewTab>>(() => new Set());
  const [zoomedImage, setZoomedImage] = useState<string | null>(null);
  const [openQuestion, setOpenQuestion] = useState<number | null>(null);
  const [releases, setReleases] = useState<FarmFlowRelease[]>([]);
  const [latestRelease, setLatestRelease] = useState<FarmFlowRelease | null>(null);
  const [loadingReleases, setLoadingReleases] = useState(true);
  const [releaseError, setReleaseError] = useState<string | null>(null);

  const windowsDownloadUrl =
    safeInstallerUrl ?? latestRelease?.downloadUrl ?? farmFlowLatestReleasePageUrl;

  const latestDownloadInfo =
    latestRelease &&
    [
      latestRelease.tagName,
      latestRelease.downloadSizeLabel,
      latestRelease.downloadCount != null
        ? `${latestRelease.downloadCount.toLocaleString()} downloads`
        : null,
    ]
      .filter(Boolean)
      .join(' • ');

  useEffect(() => {
    let isMounted = true;

    const loadProducts = async () => {
      try {
        const activeProducts = await fetchSoftwareProducts();
        if (isMounted) {
          setProducts(activeProducts.filter((product) => /farmflow/i.test(product.name)));
        }
      } catch (error) {
        console.error('Error loading FarmFlow products:', error);
        if (isMounted) {
          setProductError(
            error instanceof Error ? error.message : 'Unable to load FarmFlow plans right now.'
          );
        }
      } finally {
        if (isMounted) setLoadingProducts(false);
      }
    };

    void loadProducts();
    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    let isMounted = true;

    const loadScreenshots = async () => {
      try {
        const screenshotList = await fetchFarmFlowScreenshots();
        if (isMounted) {
          const screenshotMap: Partial<Record<PreviewTab, FarmFlowScreenshot>> = {};
          screenshotList.forEach((screenshot) => {
            screenshotMap[screenshot.screenKey] = screenshot;
          });
          setScreenshots(screenshotMap);
        }
      } catch (error) {
        console.error('Error loading FarmFlow screenshots:', error);
        if (isMounted) {
          setScreenshotError(
            error instanceof Error ? error.message : 'Unable to load FarmFlow screenshots.'
          );
        }
      } finally {
        if (isMounted) setLoadingScreenshots(false);
      }
    };

    void loadScreenshots();
    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    let isMounted = true;

    const loadReleases = async () => {
      let releaseList: FarmFlowRelease[] = [];

      try {
        releaseList = await fetchFarmFlowReleases();
        if (isMounted) setReleases(releaseList);
      } catch (error) {
        console.error('Error loading FarmFlow releases:', error);
        if (isMounted) {
          setReleaseError(
            error instanceof Error ? error.message : 'Unable to load FarmFlow releases right now.'
          );
        }
      }

      try {
        const latest = await fetchFarmFlowLatestRelease();
        if (isMounted) {
          setLatestRelease(latest ?? releaseList[0] ?? null);
        }
      } catch (error) {
        console.error('Error loading latest FarmFlow release:', error);
        if (isMounted) {
          setLatestRelease(releaseList[0] ?? null);
        }
      } finally {
        if (isMounted) setLoadingReleases(false);
      }
    };

    void loadReleases();
    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    const previousTitle = document.title;
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    const previousDescription = description?.content;
    const metaValues: Array<[string, string]> = [
      ['og:title', 'FarmFlow — Professional Digital Workflow Software'],
      [
        'og:description',
        'Discover FarmFlow, a professional desktop workspace for authorized account management, device organization, content publishing, and real-time workflow monitoring.',
      ],
      ['og:type', 'website'],
    ];
    const previousMeta = metaValues.map(([property]) => {
      let element = document.querySelector<HTMLMetaElement>(`meta[property="${property}"]`);
      const created = !element;
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute('property', property);
        document.head.appendChild(element);
      }
      const previousContent = element.content;
      return { element, created, previousContent };
    });

    document.title = 'FarmFlow — Professional Digital Workflow Software';
    if (description) {
      description.content =
        'Discover FarmFlow, a professional desktop workspace for authorized account management, device organization, content publishing, and real-time workflow monitoring.';
    }
    metaValues.forEach(([, content], index) => {
      previousMeta[index].element.content = content;
    });

    const screenshot = screenshots.HOME?.imageUrl;
    let imageMeta: HTMLMetaElement | null = null;
    let createdImageMeta = false;
    let previousImageContent: string | null = null;
    if (screenshot) {
      imageMeta = document.querySelector<HTMLMetaElement>('meta[property="og:image"]');
      if (!imageMeta) {
        imageMeta = document.createElement('meta');
        imageMeta.setAttribute('property', 'og:image');
        document.head.appendChild(imageMeta);
        createdImageMeta = true;
      } else {
        previousImageContent = imageMeta.content;
      }
      imageMeta.content = new URL(screenshot, window.location.href).toString();
    }

    return () => {
      document.title = previousTitle;
      if (description && previousDescription !== undefined) {
        description.content = previousDescription;
      }
      previousMeta.forEach(({ element, created, previousContent }) => {
        if (created) element.remove();
        else element.content = previousContent;
      });
      if (imageMeta) {
        if (createdImageMeta) imageMeta.remove();
        else if (previousImageContent !== null) imageMeta.content = previousImageContent;
      }
    };
  }, [screenshots.HOME?.imageUrl]);

  useEffect(() => {
    if (!zoomedImage) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setZoomedImage(null);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [zoomedImage]);

  const activePreview = screenshots[activeTab];
  const activePreviewImage = activePreview?.imageUrl;
  const showActivePreview =
    Boolean(activePreviewImage) &&
    !loadingScreenshots &&
    !screenshotError &&
    !failedImages.has(activeTab);

  const renderPreview = (tab: PreviewTab, className: string) => {
    const screenshot = screenshots[tab];
    const image = screenshot?.imageUrl;

    if (loadingScreenshots) {
      return (
        <div
          className={`${className} flex min-h-[220px] items-center justify-center bg-[#090d16] px-6 text-center`}
          role="status"
        >
          <p className="text-sm text-slate-400">Loading FarmFlow screenshots…</p>
        </div>
      );
    }

    if (screenshotError || !image || failedImages.has(tab)) {
      return (
        <div
          className={`${className} flex min-h-[220px] flex-col items-center justify-center gap-3 bg-[#090d16] px-6 text-center`}
          role={screenshotError ? 'alert' : 'status'}
        >
          <Monitor className="h-8 w-8 text-blue-400" aria-hidden="true" />
          <p className="max-w-sm text-sm text-slate-400">
            {screenshotError
              ? 'Could not load FarmFlow screenshots from Supabase. Check the screenshot table and access settings.'
              : failedImages.has(tab)
                ? `The ${tab.toLowerCase()} screenshot could not be loaded. Check its Storage path and public access.`
                : 'Official FarmFlow screenshots are not available yet.'}
          </p>
        </div>
      );
    }

    return (
      <button
        type="button"
        className={`${className} block w-full cursor-zoom-in bg-[#090d16]`}
        onClick={() => setZoomedImage(image)}
        aria-label={`Enlarge FarmFlow ${tab.toLowerCase()} screenshot`}
      >
        <img
          src={image}
          alt={screenshot.altText || `FarmFlow ${tab.toLowerCase()} application screenshot`}
          className="block h-auto max-h-[520px] w-full object-contain"
          loading={tab === 'HOME' ? 'eager' : 'lazy'}
          decoding="async"
          onError={() =>
            setFailedImages((previous) => new Set(previous).add(tab))
          }
        />
        <span className="sr-only">Select to enlarge image</span>
      </button>
    );
  };

  return (
    <main className="overflow-hidden bg-[#050505] pt-24 text-white">
      <section className="relative flex min-h-[calc(100svh-6rem)] items-center py-14 sm:py-20">
        <div className="pointer-events-none absolute inset-y-0 right-0 w-full md:w-3/5">
          <div className="absolute right-[-15%] top-[15%] h-[70%] w-[80%] rounded-full bg-blue-600/10 blur-[100px]" />
        </div>
        <div className="relative mx-auto grid w-full max-w-[1400px] grid-cols-1 items-center gap-12 px-4 sm:px-8 lg:grid-cols-2 lg:gap-10 lg:px-16">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
            className="relative z-10"
          >
            <div className="mb-6 flex flex-wrap items-center gap-2">
              <motion.span
                layout
                className="inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/10 px-3 py-1.5 text-[10px] font-semibold tracking-[0.14em] text-blue-200 sm:text-xs"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
                AUTOMATION SOFTWARE
              </motion.span>
              {latestRelease && (
                <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1.5 text-[10px] font-semibold tracking-wide text-slate-200 sm:text-xs">
                  v{latestRelease.version}
                  <span className="text-slate-500">·</span>
                  <time dateTime={latestRelease.publishedAt}>{latestRelease.formattedDate}</time>
                </span>
              )}
            </div>
            <h1 className="mb-6 text-[clamp(2.75rem,6vw,5.5rem)] font-black leading-[0.94] tracking-[-0.055em]">
              <span className="text-transparent [background-image:linear-gradient(100deg,#fff_8%,#c7d8ff_45%,#6ea5ff_90%)] [background-clip:text]">
                FarmFlow
              </span>
              <br />
              Release updates,
              <br />
              ready when you are.
            </h1>
            <p className="mb-8 max-w-xl text-sm leading-7 text-slate-400 sm:text-base">
              FarmFlow is an all-in-one desktop productivity solution for digital creators and
              online businesses. Manage authorized accounts, organize devices, streamline content
              publishing, and monitor your workflow from one professional workspace.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => scrollToSection('farmflow-pricing')}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#103783] px-7 py-3 text-sm font-semibold text-white shadow-[0_0_22px_rgba(16,55,131,0.35)] transition-colors hover:bg-[#1545a1]"
              >
                Get Started <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('farmflow-releases')}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/20 px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                What&apos;s New <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.12, ease: 'easeOut' }}
            className="relative mx-auto w-full max-w-[650px]"
          >
            <div className="absolute -inset-5 rounded-[2rem] bg-blue-500/10 blur-2xl" />
            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#080b12] shadow-2xl shadow-blue-950/30">
              <div className="flex h-12 items-center gap-2 border-b border-white/10 px-4">
                <span className="h-2 w-2 rounded-full bg-white/20" />
                <span className="h-2 w-2 rounded-full bg-white/20" />
                <span className="h-2 w-2 rounded-full bg-white/20" />
                <span className="ml-3 text-[11px] tracking-wide text-slate-500">FarmFlow</span>
              </div>
              {renderPreview('HOME', 'aspect-[16/10]')}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="border-y border-white/[0.07] bg-white/[0.015] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-16">
          <div className="mb-10 max-w-2xl">
            <p className="mb-3 text-xs font-semibold tracking-[0.16em] text-blue-300">ONE WORKSPACE</p>
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Everything in One Workspace.
            </h2>
            <p className="mt-3 text-sm text-slate-400 sm:text-base">
              Designed to simplify your digital workflow and improve productivity.
            </p>
          </div>
          <div className="grid gap-7 sm:grid-cols-3">
            {[
              { label: 'Multi-Device Management', icon: Smartphone },
              { label: 'Unified Account Workspace', icon: Layers3 },
              { label: 'Real-Time Workflow Monitoring', icon: Activity },
            ].map(({ label, icon: Icon }) => (
              <div key={label} className="flex items-center gap-4 border-t border-white/10 pt-5">
                <Icon className="h-5 w-5 shrink-0 text-blue-300" aria-hidden="true" />
                <h3 className="text-sm font-medium text-slate-200">{label}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="farmflow-features" className="scroll-mt-24 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-16">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="mb-3 text-xs font-semibold tracking-[0.16em] text-blue-300">CAPABILITIES</p>
              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Made for your workflow.</h2>
            </div>
            <p className="max-w-md text-sm text-slate-400">
              These capabilities are listed for FarmFlow. Confirm availability and compatibility
              against the released application.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {features.map(({ title, description, icon: Icon }) => (
              <motion.article
                key={title}
                whileHover={{ y: -3 }}
                transition={{ duration: 0.18 }}
                className="rounded-xl border border-white/10 bg-white/[0.025] p-5 transition-colors hover:border-blue-400/30"
              >
                <Icon className="mb-5 h-5 w-5 text-blue-300" aria-hidden="true" />
                <h3 className="mb-2 text-sm font-semibold text-white">{title}</h3>
                <p className="text-xs leading-6 text-slate-400">{description}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-white/[0.07] bg-white/[0.015] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-16">
          <div className="mb-9 max-w-2xl">
            <p className="mb-3 text-xs font-semibold tracking-[0.16em] text-blue-300">APPLICATION PREVIEW</p>
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Explore the FarmFlow Workspace.
            </h2>
          </div>
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#080b12]">
            <div className="flex flex-wrap items-center gap-1 border-b border-white/10 px-3 py-3 sm:px-5">
              {previewTabs.map(({ id }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setActiveTab(id)}
                  aria-pressed={activeTab === id}
                  className={`rounded-full px-4 py-2 text-[11px] font-semibold tracking-[0.12em] transition-colors ${
                    activeTab === id
                      ? 'bg-blue-500/15 text-blue-200'
                      : 'text-slate-500 hover:text-white'
                  }`}
                >
                  {id}
                </button>
              ))}
            </div>
            <div className="grid items-center lg:grid-cols-[1.4fr_0.6fr]">
              <div className="p-3 sm:p-5">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden rounded-xl border border-white/10"
                  >
                    {renderPreview(activeTab, 'aspect-[16/10]')}
                  </motion.div>
                </AnimatePresence>
                {showActivePreview && (
                  <p className="mt-2 text-center text-[11px] text-slate-500">
                    Select the image to enlarge
                  </p>
                )}
              </div>
              <div className="px-5 pb-6 pt-2 sm:px-8 lg:py-8">
                <p className="mb-3 text-xs font-semibold tracking-[0.14em] text-blue-300">{activeTab}</p>
                <p className="text-sm leading-7 text-slate-400">
                  {activePreview?.description ||
                    previewTabs.find((tab) => tab.id === activeTab)?.description}
                </p>
                {!activePreviewImage && !loadingScreenshots && !screenshotError && (
                  <p className="mt-4 text-xs leading-5 text-slate-500">
                    Product screenshots will appear here when verified images are provided.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-16">
          <div className="mb-10">
            <p className="mb-3 text-xs font-semibold tracking-[0.16em] text-blue-300">GET STARTED</p>
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">A clear path to a better workflow.</h2>
          </div>
          <ol className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {[
              'Download FarmFlow',
              'Configure Your Workspace',
              'Organize Authorized Accounts and Devices',
              'Manage and Monitor Your Workflow',
            ].map((step, index) => (
              <li key={step} className="border-t border-white/10 pt-5">
                <span className="mb-4 block font-mono text-sm text-blue-300">
                  {String(index + 1).padStart(2, '0')} <span aria-hidden="true">—</span>
                </span>
                <h3 className="max-w-[16rem] text-base font-medium leading-7 text-slate-100">
                  {step}
                </h3>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="farmflow-pricing" className="scroll-mt-24 border-y border-white/[0.07] bg-white/[0.015] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-16">
          <div className="mb-10 max-w-2xl">
            <p className="mb-3 text-xs font-semibold tracking-[0.16em] text-blue-300">LICENSE PLANS</p>
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Choose your FarmFlow plan.</h2>
            <p className="mt-3 text-sm text-slate-400">
              Pricing and duration are shown from active FarmFlow products.
            </p>
          </div>
          {loadingProducts && (
            <div className="rounded-xl border border-white/10 p-8 text-center text-sm text-slate-400" role="status">
              Loading FarmFlow plans…
            </div>
          )}
          {!loadingProducts && productError && (
            <div className="rounded-xl border border-red-400/25 bg-red-400/5 p-6 text-sm text-red-200" role="alert">
              <p className="font-medium">FarmFlow plans could not be loaded.</p>
              <p className="mt-2 break-words text-red-200/70">{productError}</p>
            </div>
          )}
          {!loadingProducts && !productError && products.length === 0 && (
            <div className="rounded-xl border border-white/10 p-8 text-center">
              <CircleHelp className="mx-auto mb-3 h-5 w-5 text-slate-500" aria-hidden="true" />
              <p className="text-sm text-slate-300">No active FarmFlow plans are available right now.</p>
              <p className="mt-2 text-xs text-slate-500">
                Check back later or contact support for availability.
              </p>
            </div>
          )}
          {!loadingProducts && !productError && products.length > 0 && (
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {products.map((product) => {
                const isMonthlyPro = /monthly pro/i.test(product.name);
                return (
                  <article
                    key={product.id}
                    className={`relative flex flex-col rounded-xl border p-5 ${
                      isMonthlyPro
                        ? 'border-blue-400/50 bg-blue-500/[0.07]'
                        : 'border-white/10 bg-white/[0.025]'
                    }`}
                  >
                    {isMonthlyPro && (
                      <span className="absolute right-4 top-4 rounded-full bg-blue-400/15 px-2.5 py-1 text-[10px] font-semibold text-blue-200">
                        POPULAR
                      </span>
                    )}
                    <h3 className="min-h-11 pr-16 text-sm font-semibold leading-6">{product.name}</h3>
                    <p className="mt-5 text-3xl font-semibold tracking-tight">{product.price}</p>
                    <p className="mt-2 text-xs text-slate-400">
                      {product.duration ? `License duration: ${product.duration}` : 'Duration not specified'}
                    </p>
                    <a
                      href="https://t.me/Hean_Lyhoeng"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-6 inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-white/20 px-4 py-2 text-xs font-semibold transition-colors hover:border-blue-300 hover:bg-blue-500/10"
                    >
                      Purchase License <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </article>
                );
              })}
            </div>
          )}
          <p className="mt-5 text-xs text-slate-500">
            Purchases are handled through the existing support workflow. No online payment or
            automatic license activation is provided here.
          </p>
        </div>
      </section>

      <section
        id="farmflow-releases"
        className="scroll-mt-24 border-y border-white/[0.07] bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(59,130,246,0.14),transparent)] py-20 sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-16">
          <div className="mb-10 max-w-2xl">
            <p className="mb-3 text-xs font-semibold tracking-[0.16em] text-blue-300">RELEASE NOTES</p>
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">What&apos;s new in FarmFlow.</h2>
            <p className="mt-3 text-sm text-slate-400">
              Pulled automatically from{' '}
              <a
                href="https://github.com/HeanLyhoeng/FarmFlow-Releases/releases"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-300/90 underline-offset-2 hover:text-blue-200 hover:underline"
              >
                GitHub Releases
              </a>{' '}
              when you publish an update.
            </p>
          </div>

          {loadingReleases && (
            <div
              className="rounded-2xl border border-white/10 p-8 text-center text-sm text-slate-400"
              role="status"
            >
              Loading release notes…
            </div>
          )}

          {!loadingReleases && releaseError && (
            <div
              className="rounded-2xl border border-red-400/25 bg-red-400/5 p-6 text-sm text-red-200"
              role="alert"
            >
              <p className="font-medium">Release notes could not be loaded.</p>
              <p className="mt-2 break-words text-red-200/70">{releaseError}</p>
            </div>
          )}

          {!loadingReleases && !releaseError && releases.length === 0 && (
            <div className="rounded-2xl border border-white/10 p-8 text-center text-sm text-slate-400">
              No published releases yet. They will appear here after the first GitHub release.
            </div>
          )}

          {!loadingReleases && !releaseError && releases.length > 0 && (
            <div className="space-y-6">
              {releases.map((release) => {
                const changeCount = release.improvements.length + release.fixes.length;
                const downloadHref = release.downloadUrl;
                return (
                  <article
                    key={release.tagName}
                    className="rounded-2xl border border-blue-500/15 bg-[#080b14] p-5 shadow-lg shadow-blue-950/20 sm:p-7"
                  >
                    <div className="mb-6 flex flex-col gap-4 border-b border-white/[0.06] pb-5 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <div className="flex flex-wrap items-center gap-3">
                          <h3 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                            {release.version}
                          </h3>
                          <time
                            dateTime={release.publishedAt}
                            className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-slate-300"
                          >
                            {release.formattedDate}
                          </time>
                        </div>
                        <p className="mt-2 text-sm text-slate-400">
                          {changeCount > 0
                            ? `This release includes ${changeCount} change${changeCount === 1 ? '' : 's'}.`
                            : 'Release details are available on GitHub.'}
                        </p>
                      </div>
                      {downloadHref ? (
                        <a
                          href={downloadHref}
                          className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#103783] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1545a1]"
                          download={release.downloadFileName}
                        >
                          <Download className="h-4 w-4" aria-hidden="true" />
                          Download
                        </a>
                      ) : (
                        <span className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-xl border border-white/15 px-5 py-2.5 text-sm text-slate-500">
                          No installer asset
                        </span>
                      )}
                    </div>

                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="rounded-xl border border-blue-400/25 bg-blue-500/[0.06] p-4 sm:p-5">
                        <p className="mb-3 flex items-center gap-2 text-sm font-semibold text-blue-300">
                          <Sparkles className="h-4 w-4" aria-hidden="true" />
                          Improvements ({release.improvements.length})
                        </p>
                        {release.improvements.length > 0 ? (
                          <ul className="space-y-2 text-sm leading-6 text-slate-300">
                            {release.improvements.map((item) => (
                              <li key={item} className="flex gap-2">
                                <span className="text-blue-400" aria-hidden="true">
                                  •
                                </span>
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        ) : (
                          <p className="text-sm text-slate-500">No improvements listed for this version.</p>
                        )}
                      </div>

                      <div className="rounded-xl border border-red-500/25 bg-red-500/[0.04] p-4 sm:p-5">
                        <p className="mb-3 flex items-center gap-2 text-sm font-semibold text-red-300">
                          <Bug className="h-4 w-4" aria-hidden="true" />
                          Fixes ({release.fixes.length})
                        </p>
                        {release.fixes.length > 0 ? (
                          <ul className="space-y-2 text-sm leading-6 text-slate-300">
                            {release.fixes.map((item) => (
                              <li key={item} className="flex gap-2">
                                <span className="text-red-400" aria-hidden="true">
                                  •
                                </span>
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        ) : (
                          <p className="text-sm text-slate-500">No fixes listed for this version.</p>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="mx-auto flex max-w-7xl flex-col gap-9 px-4 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-16">
          <div className="max-w-2xl">
            <p className="mb-3 text-xs font-semibold tracking-[0.16em] text-blue-300">FARMFLOW DOWNLOAD</p>
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Ready to Get Started?</h2>
            <p className="mt-3 text-sm text-slate-400">
              Download FarmFlow and experience a more organized digital workspace.
            </p>
            <p className="mt-4 text-xs text-slate-500">
              Supported operating system: Windows PC.
              {latestRelease
                ? ` Latest release: v${latestRelease.version} (${latestRelease.formattedDate}).`
                : ' Release details load from GitHub when available.'}
            </p>
          </div>
          <div className="flex flex-col items-stretch gap-2 sm:items-end lg:shrink-0">
            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                id="ff-download"
                href={windowsDownloadUrl}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#103783] px-6 py-3 text-sm font-semibold text-white shadow-[0_0_22px_rgba(16,55,131,0.35)] transition-colors hover:bg-[#1545a1]"
                download={latestRelease?.downloadFileName}
              >
                <Download className="h-4 w-4" aria-hidden="true" /> Download FarmFlow for Windows
              </a>
              <a
                href="https://t.me/Hean_Lyhoeng"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/20 px-6 py-3 text-sm font-semibold transition-colors hover:bg-white/10"
              >
                Contact Support
              </a>
            </div>
            <p id="ff-info" className="text-center text-xs text-slate-500 sm:text-right">
              {loadingReleases && !latestDownloadInfo
                ? 'Checking latest release…'
                : latestDownloadInfo ||
                  'Opens the latest GitHub release if the download link is still loading.'}
            </p>
            <button
              type="button"
              lang="km"
              onClick={() => scrollToSection('farmflow-guide')}
              className="font-khmer text-center text-xs font-medium text-blue-300 underline-offset-2 hover:text-blue-200 hover:underline sm:text-right"
            >
              អានរបៀបដំឡើង និងប្រើ (ភាសាខ្មែរ) ↓
            </button>
          </div>
        </div>
      </section>

      <FarmFlowUserGuide downloadUrl={windowsDownloadUrl} />

      <section className="border-t border-white/[0.07] bg-white/[0.015] py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-8 lg:px-16">
          <div className="mb-8">
            <p className="mb-3 text-xs font-semibold tracking-[0.16em] text-blue-300">QUESTIONS</p>
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Frequently asked.</h2>
          </div>
          <div className="divide-y divide-white/10 border-y border-white/10">
            {questions.map(({ question, answer }, index) => {
              const isOpen = openQuestion === index;
              const answerText =
                index === 3 && !loadingProducts && !productError
                  ? products.some((product) => /trial/i.test(product.name))
                    ? 'An active FarmFlow Trial plan is listed above. Contact support to request it.'
                    : 'No active FarmFlow Trial plan is currently listed. Contact support to ask about availability.'
                  : answer;
              return (
                <div key={question}>
                  <button
                    type="button"
                    className="flex min-h-14 w-full items-center justify-between gap-4 py-4 text-left text-sm font-medium text-slate-200 hover:text-white"
                    aria-expanded={isOpen}
                    aria-controls={`farmflow-faq-${index}`}
                    onClick={() => setOpenQuestion(isOpen ? null : index)}
                  >
                    {question}
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-slate-500 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                      aria-hidden="true"
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`farmflow-faq-${index}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-3xl pb-5 pr-8 text-sm leading-6 text-slate-400">
                          {answerText}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <AnimatePresence>
        {zoomedImage && (
          <motion.div
            className="fixed inset-0 z-[1100] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm sm:p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setZoomedImage(null)}
            role="dialog"
            aria-modal="true"
            aria-label="Enlarged FarmFlow application screenshot"
          >
            <button
              type="button"
              className="absolute right-4 top-4 rounded-full border border-white/20 bg-black/60 p-3 text-white"
              aria-label="Close enlarged screenshot"
              onClick={() => setZoomedImage(null)}
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
            <img
              src={zoomedImage}
              alt="Enlarged FarmFlow application screenshot"
              className="max-h-full max-w-full object-contain"
              onClick={(event) => event.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
};
