import React from 'react';
import { BookOpen, Download, ExternalLink } from 'lucide-react';
import { farmFlowLatestReleasePageUrl } from '../Nuel-folio ux_ui-portfolio/src/services/farmflowService';

const troubleshootingRows: { issue: string; action: string }[] = [
  {
    issue: 'ADB was not found',
    action:
      'ពិនិត្យ internet រួចចុច Try Again។ បើនៅតែមិនបាន ចុច Choose adb.exe... ហើយជ្រើស adb.exe ក្នុង folder របស់ MuMu Player',
  },
  {
    issue: 'This key belongs to a different device / This key is not valid for this device',
    action: 'ផ្ញើ HWID របស់កុំព្យូទ័រនេះទៅអ្នកលក់ ដើម្បីសុំ key ថ្មី',
  },
  {
    issue: 'This key has expired / License expired',
    action: 'ទាក់ទងអ្នកលក់ដើម្បីបន្ត license',
  },
  {
    issue: 'The license server cannot be reached',
    action: 'ពិនិត្យ internet រួចសាកម្តងទៀត',
  },
  {
    issue: 'The system clock appears to have been moved back',
    action: 'កែថ្ងៃ និងម៉ោងក្នុង Windows ឱ្យត្រឹមត្រូវ',
  },
  {
    issue: 'Setup ប្រាប់ថា FarmFlow កំពុងដំណើរការ',
    action: 'បិទ FarmFlow រួចបន្តដំឡើង',
  },
  {
    issue: 'Antivirus រារាំង FarmFlow',
    action: 'កុំបិទ antivirus។ ថតរូបសារនោះ ហើយផ្ញើទៅអ្នកលក់',
  },
];

type FarmFlowUserGuideProps = {
  downloadUrl?: string;
};

export const FarmFlowUserGuide: React.FC<FarmFlowUserGuideProps> = ({ downloadUrl }) => {
  const releaseLink = downloadUrl ?? farmFlowLatestReleasePageUrl;

  return (
    <section
      id="farmflow-guide"
      className="scroll-mt-24 border-t border-white/[0.07] py-20 sm:py-28"
      lang="km"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-8 lg:px-16">
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-3 flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-emerald-300">
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              USER GUIDE
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              FarmFlow — របៀបទាញយក និងដំឡើង
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-400">
              សង្ខេបជំហានសម្រាប់អ្នកប្រើ។ អាចទាញឯកសារពេញលេញ{' '}
              <a
                href="/docs/FarmFlow-User-Guide.km.md"
                className="text-emerald-300 underline-offset-2 hover:underline"
                download
              >
                FarmFlow-User-Guide.km.md
              </a>
            </p>
          </div>
          <a
            href={releaseLink}
            className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-5 py-2.5 text-sm font-semibold text-emerald-200 transition-colors hover:bg-emerald-500/20"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            Download version ចុងក្រោយ
          </a>
        </div>

        <div className="space-y-10 text-sm leading-7 text-slate-300">
          <article className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:p-8">
            <h3 className="mb-4 text-lg font-semibold text-white">1. ទាញយក</h3>
            <ol className="list-decimal space-y-2 pl-5">
              <li>
                បើកទំព័រ{' '}
                <a
                  href={farmFlowLatestReleasePageUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-emerald-300 hover:underline"
                >
                  Download FarmFlow (version ចុងក្រោយ)
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                នៅក្រោម <strong className="text-slate-200">Assets</strong> ចុចលើ{' '}
                <code className="rounded bg-black/40 px-1.5 py-0.5 text-xs text-emerald-200">
                  FarmFlow-Setup-x.x.x.exe
                </code>
              </li>
            </ol>
            <p className="mt-4 rounded-lg border border-amber-500/25 bg-amber-500/5 px-4 py-3 text-xs leading-6 text-amber-100/90">
              ទាញយកតែឯកសារ <strong>.exe</strong> មួយនេះគត់។ ឯកសារ SHA256SUMS.txt, update.json,
              update.json.sig, Source code — មិនចាំបាច់ទេ។
            </p>
            <p className="mt-4 font-medium text-slate-200">កុំព្យូទ័រត្រូវមាន៖</p>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-slate-400">
              <li>Windows 10 (1809+) ឬ Windows 11, 64-bit</li>
              <li>ទំហំទំនេរយ៉ាងតិច 1 GB</li>
              <li>Internet</li>
              <li>MuMu Player ដែលបានដំឡើងរួច</li>
            </ul>
          </article>

          <article className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:p-8">
            <h3 className="mb-4 text-lg font-semibold text-white">2. ដំឡើង</h3>
            <ol className="list-decimal space-y-2 pl-5">
              <li>ចុចពីរដងលើ FarmFlow-Setup-x.x.x.exe</li>
              <li>
                បើ Windows បង្ហាញ &quot;Windows protected your PC&quot; — ពិនិត្យថាទាញពីតំណរបឋម រួច{' '}
                <strong className="text-slate-200">More info</strong> →{' '}
                <strong className="text-slate-200">Run anyway</strong>
              </li>
              <li>ធីក Create a desktop shortcut បើចង់បាន icon លើ Desktop រួច Next → Install</li>
              <li>ចុច Finish ដើម្បីបើក FarmFlow</li>
            </ol>
            <p className="mt-4 text-slate-400">មិនត្រូវការសិទ្ធិ Administrator ទេ។</p>
          </article>

          <article className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:p-8">
            <h3 className="mb-4 text-lg font-semibold text-white">3. បើកប្រើដោយ License Key</h3>
            <p className="mb-3 text-slate-400">ពេលបើកលើកដំបូង ផ្ទាំង License Activation នឹងបង្ហាញ៖</p>
            <ol className="list-decimal space-y-2 pl-5">
              <li>ចុច Copy ដើម្បីចម្លង HWID (Device ID)</li>
              <li>ផ្ញើ HWID ទៅអ្នកលក់ ដើម្បីទទួល License Key</li>
              <li>ដាក់ key ក្នុងប្រអប់ License Key រួចចុច Activate</li>
            </ol>
            <p className="mt-4 text-xs text-slate-500">
              Key ចេញសម្រាប់កុំព្យូទ័រមួយ។ កុំផ្ញើ key ទៅអ្នកដទៃ។
            </p>
          </article>

          <article className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:p-8">
            <h3 className="mb-4 text-lg font-semibold text-white">4. ភ្ជាប់ MuMu Player</h3>
            <ol className="list-decimal space-y-2 pl-5">
              <li>បើក MuMu Player ហើយរង់ចាំវាដំណើរការពេញលេញ</li>
              <li>បើក FarmFlow</li>
            </ol>
            <p className="mt-4 text-slate-400">
              បើមិនមាន ADB ទេ FarmFlow នឹងទាញយកពី Google ដោយខ្លួនឯង (ប្រហែល 8 MB)។
            </p>
          </article>

          <article className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:p-8">
            <h3 className="mb-4 text-lg font-semibold text-white">5. Update ទៅ version ថ្មី</h3>
            <p>
              ពេលមាន version ថ្មី ផ្ទាំង <strong className="text-slate-200">Software Update</strong>{' '}
              នឹងបង្ហាញ — ចុច Update Now។ Account និងការកំណត់នៅដដែល។
            </p>
            <p className="mt-3 text-slate-400">
              ពិនិត្យដោយខ្លួនឯង៖ SETTING → Check for Updates។ លើគេហទំព័រមើល Release Notes
              ផ្នែកខាងលើ (ទាញពី GitHub ដោយស្វ័យប្រវត្តិ)។
            </p>
          </article>

          <article className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:p-8">
            <h3 className="mb-4 text-lg font-semibold text-white">ដោះស្រាយបញ្ហា</h3>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[32rem] border-collapse text-left text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-white/10 text-slate-400">
                    <th className="py-3 pr-4 font-medium">សារ / បញ្ហា</th>
                    <th className="py-3 font-medium">ធ្វើដូចម្តេច</th>
                  </tr>
                </thead>
                <tbody>
                  {troubleshootingRows.map((row) => (
                    <tr key={row.issue} className="border-b border-white/[0.06] align-top">
                      <td className="py-3 pr-4 font-medium text-slate-200">{row.issue}</td>
                      <td className="py-3 text-slate-400">{row.action}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </article>

          <article className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:p-8">
            <h3 className="mb-4 text-lg font-semibold text-white">លុបកម្មវិធី</h3>
            <p>
              Windows Settings → Apps → Installed apps → FarmFlow → Uninstall
            </p>
            <p className="mt-3 text-slate-400">
              Account ការកំណត់ និង backup មិនត្រូវបានលុប — នៅ{' '}
              <code className="rounded bg-black/40 px-1.5 py-0.5 text-xs">%LOCALAPPDATA%\FarmFlow</code>
            </p>
            <p className="mt-6 text-sm">
              ជំនួយ៖{' '}
              <a
                href="https://t.me/Hean_Lyhoeng"
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-300 hover:underline"
              >
                Telegram — Hean_Lyhoeng
              </a>
            </p>
          </article>
        </div>
      </div>
    </section>
  );
};