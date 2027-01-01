# FarmFlow — របៀបទាញយក និងដំឡើង

ទំព័រវេបសាយ៖ [FarmFlow](https://heanlyhoeng.xyz/#/farmflow) (ឬ `#/farmflow` លើ portfolio របស់អ្នក)

## 1. ទាញយក

1. បើកទំព័រ **[Download FarmFlow (version ចុងក្រោយ)](https://github.com/HeanLyhoeng/FarmFlow-Releases/releases/latest)**
2. នៅក្រោមពាក្យ **Assets** ចុចលើឯកសារ **`FarmFlow-Setup-x.x.x.exe`** (ឧទាហរណ៍ `FarmFlow-Setup-1.0.7.exe`)

> **ទាញយកតែឯកសារ `.exe` មួយនេះគត់។** ឯកសារផ្សេងទៀត (`SHA256SUMS.txt`, `update.json`, `update.json.sig`, `Source code`) មិនចាំបាច់ទេ។

**កុំព្យូទ័រត្រូវមាន៖**

- Windows 10 (version 1809 ឡើងទៅ) ឬ Windows 11, 64-bit
- ទំហំទំនេរយ៉ាងតិច 1 GB
- Internet
- MuMu Player ដែលបានដំឡើងរួច

## 2. ដំឡើង

1. ចុចពីរដងលើ `FarmFlow-Setup-x.x.x.exe`
2. បើ Windows បង្ហាញ **"Windows protected your PC"** សូមពិនិត្យថាអ្នកបានទាញយកពីទំព័រខាងលើ រួចចុច **More info** → **Run anyway**
3. ធីក **Create a desktop shortcut** បើចង់បាន icon លើ Desktop រួចចុច **Next** → **Install**
4. ចុច **Finish** ដើម្បីបើក FarmFlow

មិនត្រូវការសិទ្ធិ Administrator ទេ។

## 3. បើកប្រើដោយ License Key

ពេលបើកលើកដំបូង ផ្ទាំង **License Activation** នឹងបង្ហាញ៖

1. ចុច **Copy** ដើម្បីចម្លង **HWID (Device ID)**
2. ផ្ញើ HWID នោះទៅអ្នកលក់ ដើម្បីទទួលបាន License Key
3. ដាក់ key ក្នុងប្រអប់ **License Key** រួចចុច **Activate**

Key ដែលចេញសម្រាប់កុំព្យូទ័រមួយ ប្រើលើកុំព្យូទ័រផ្សេងមិនបានទេ។ សូមកុំផ្ញើ key របស់អ្នកទៅអ្នកដទៃ។

## 4. ភ្ជាប់ MuMu Player

1. បើក MuMu Player ហើយរង់ចាំវាដំណើរការពេញលេញ
2. បើក FarmFlow

បើកុំព្យូទ័រមិនមាន ADB ទេ FarmFlow នឹងទាញយកវាពី Google ដោយខ្លួនឯង (ប្រហែល 8 MB តែម្តងប៉ុណ្ណោះ)។

## 5. Update ទៅ version ថ្មី

ពេលមាន version ថ្មី FarmFlow នឹងបង្ហាញផ្ទាំង **Software Update**។ ចុច **Update Now** រួចរង់ចាំវាដំឡើង។ Account និងការកំណត់របស់អ្នកនៅដដែល។

ដើម្បីពិនិត្យដោយខ្លួនឯង៖ បើក **SETTING** → **Check for Updates**។

លើគេហទំព័រ អ្នកអាចមើល **Release Notes** នៅ [#/farmflow](https://heanlyhoeng.xyz/#/farmflow) — ទិន្នន័យទាញពី [GitHub Releases](https://github.com/HeanLyhoeng/FarmFlow-Releases/releases) ដោយស្វ័យប្រវត្តិ។

## ដោះស្រាយបញ្ហា

| សារ ឬបញ្ហា | ធ្វើដូចម្តេច |
|---|---|
| **ADB was not found** | ពិនិត្យ internet រួចចុច **Try Again**។ បើនៅតែមិនបាន ចុច **Choose adb.exe...** ហើយជ្រើស `adb.exe` ក្នុង folder របស់ MuMu Player |
| **This key belongs to a different device** ឬ **This key is not valid for this device** | ផ្ញើ HWID របស់កុំព្យូទ័រនេះទៅអ្នកលក់ ដើម្បីសុំ key ថ្មី |
| **This key has expired** ឬ **License expired** | ទាក់ទងអ្នកលក់ដើម្បីបន្ត license |
| **The license server cannot be reached** | ពិនិត្យ internet រួចសាកម្តងទៀត |
| **The system clock appears to have been moved back** | កែថ្ងៃ និងម៉ោងក្នុង Windows ឱ្យត្រឹមត្រូវ |
| Setup ប្រាប់ថា FarmFlow កំពុងដំណើរការ | បិទ FarmFlow រួចបន្តដំឡើង |
| Antivirus រារាំង FarmFlow | កុំបិទ antivirus។ ថតរូបសារនោះ ហើយផ្ញើទៅអ្នកលក់ |

## លុបកម្មវិធី

Windows **Settings** → **Apps** → **Installed apps** → **FarmFlow** → **Uninstall**

Account ការកំណត់ និង backup របស់អ្នកមិនត្រូវបានលុបទេ។ វានៅក្នុង `%LOCALAPPDATA%\FarmFlow`។

---

**ជំនួយ៖** [Telegram — Hean_Lyhoeng](https://t.me/Hean_Lyhoeng)