# Store Listing — GCal Auto Fill (Chrome Web Store & Firefox AMO)

> Last Updated: 2026-12-31
> Launch Stage: Stage 1 (100% Free / Non-Trader / Zero Telemetry / No Billing)

## Store Listing

**Extension Name** [REQUIRED]
GCal Auto Fill

**Short Description (EN — 96 / 132 chars)** [REQUIRED]
Extract dates, times, titles, and meeting URLs from Google Calendar descriptions with one click.

**Short Description (JA — 44 / 132 chars)** [REQUIRED]
Google カレンダーの説明欄から日時・タイトル・会議URLをワンクリックで自動入力します。

**Detailed Description (EN)** [REQUIRED]
```text
Paste meeting details from emails or chat into the Google Calendar description field and fill in the event title, date, time, and video meeting link with one click.

FEATURES
• Natural-language date and time extraction in English and Japanese (e.g., "December 23rd 18:00 - 19:00", "tomorrow at 3pm", "12月23日 18:00〜19:00")
• Automatic meeting URL detection for Zoom, Microsoft Teams, Google Meet, Webex, and Slack Huddles
• Smart event title generation from subject lines (Subject:, Title:, 件名:) or the first line
• Confirmation preview with Cancel/Confirm before applying changes to your event
• Automatic English/Japanese interface and system light/dark mode support

HOW TO USE
1. Open Google Calendar and create a new event.
2. Paste text containing a date, time, or meeting link into the description field.
3. Click the "✨ Auto Fill" button above the description area.
4. Review the extracted title, schedule, and meeting link, then confirm to apply.

PRIVACY
This extension does not collect, store, or transmit any personal data or calendar information. All text parsing happens locally in your browser with zero external requests.

PERMISSIONS
• Access to calendar.google.com: Used solely to display the Auto Fill button on Google Calendar event creation pages, read the description text when you click the button, and populate the event fields. This extension never runs on any other website.

SUPPORT
Found a bug or have feedback? Open an issue at https://github.com/harunonsystem/gcal-auto-fill/issues or contact the support email listed on this page.

Disclaimer: This is an independent, unofficial tool and is not affiliated with or endorsed by Google LLC. Google Calendar is a trademark of Google LLC.
```

**Detailed Description (JA)** [REQUIRED]
```text
メールやチャットで届いた打ち合わせ案内を Google カレンダーの説明欄に貼り付けるだけで、タイトル・開始／終了日時・オンライン会議 URL を自動抽出して入力欄に反映します。

主な機能
• 自然言語から日時を自動抽出（例：「12月23日 18:00〜19:00」「明日 14時」「December 23rd 18:00 - 19:00」など日本語・英語に対応）
• オンライン会議 URL を自動検出して場所欄へ入力（Zoom、Microsoft Teams、Google Meet、Webex、Slack Huddles に対応）
• 説明文の件名行や先頭行から予定タイトルを自動生成
• 適用前に抽出結果をプレビュー確認し、適用またはキャンセルを選べる確認ダイアログ
• ブラウザ言語（日本語／英語）とライト／ダークモードに自動対応

使い方
1. Google カレンダーで新しい予定の作成画面を開きます。
2. 説明欄に日時や会議 URL を含むテキストを貼り付けます。
3. 説明欄右上に表示される「✨ 自動入力」ボタンをクリックします。
4. 抽出されたタイトル・日時・会議 URL を確認し、「適用」をクリックすると入力欄に反映されます。

プライバシー
この拡張機能は個人データや閲覧履歴を一切収集・保存・外部送信しません。すべての解析処理はお使いのブラウザ内のみで完結します。

権限について
• calendar.google.com のデータ読み取りと変更：Google カレンダーの予定作成画面に自動入力ボタンを表示し、説明欄のテキストから抽出した日時・タイトル・会議 URL を予定フォームに反映するためにのみ使用します。他のウェブサイトでは動作しません。

サポート
不具合報告やご要望は https://github.com/harunonsystem/gcal-auto-fill/issues またはサポートメールアドレスまでご連絡ください。

※本拡張機能は非公式ツールであり、Google LLC とは一切関係ありません。Google Calendar は Google LLC の商標です。
```

**Category** [REQUIRED]
Productivity

**Single Purpose** [REQUIRED]
Automatically extracts the event title, date/time, and video meeting link from text pasted into the Google Calendar event description field and fills the corresponding event fields.

**Primary Language** [REQUIRED]
English (with Japanese localized listing)

---

## Graphics & Assets

| Asset | Dimensions | Status | Filename |
| --- | --- | --- | --- |
| Store Icon [REQUIRED] | 128×128 PNG | ✅ Ready (true PNG verified) | `public/icon/128.png` |
| Screenshot 1 [REQUIRED] | 1280×800 PNG | ⬜ Owner capture needed | TBD |
| Screenshot 2 [RECOMMENDED] | 1280×800 PNG | ⬜ Owner capture needed | TBD |
| Screenshot 3 [RECOMMENDED] | 1280×800 PNG | ⬜ Owner capture needed | TBD |
| Small Promo Tile [RECOMMENDED] | 440×280 PNG | ⬜ Owner capture needed | TBD |

### Screenshot Capture Notes (Anonymity-Safe)
- Capture using a dedicated test Google account with dummy calendar events only (no real name, email, real schedule, or browser bookmarks visible).
- Shot 1: Before / Confirmation toast showing pasted meeting text, `✨ Auto Fill` button, and Cancel/Confirm preview.
- Shot 2: After applying — title, start/end time, and meeting URL populated in Google Calendar.
- Shot 3: English & Japanese natural language examples + dark mode preview.

---

## Permissions Justification

| Permission / Match | Type | Justification |
| --- | --- | --- |
| `https://calendar.google.com/*` | `content_scripts.matches` | Required exclusively to display the "Auto Fill" button on Google Calendar event creation pages, read the description text in browser memory when clicked, and populate the event title, date/time, and meeting link fields. No other websites are accessed and no data leaves the device. |

- **Declared `permissions`**: None (empty).
- **Declared `host_permissions`**: None (scoped strictly to `content_scripts.matches`).
- **Remote code execution**: **No** (all JavaScript and CSS are bundled in the extension package; no `eval`, no CDN scripts).

---

## Privacy & Data Use

### Chrome Web Store Data Collection Disclosure
- **Does the extension collect user data?**: **No** (all 9 categories unchecked)
- **Data Use Certifications**:
  - [x] Data is NOT sold to third parties
  - [x] Data is NOT used for purposes unrelated to the extension's core functionality
  - [x] Data is NOT used for creditworthiness or lending purposes

### Firefox AMO Built-in Data Consent (`manifest.json`)
- `browser_specific_settings.gecko.id`: `gcal-auto-fill@harunonsystem.github.io`
- `browser_specific_settings.gecko.strict_min_version`: `140.0`
- `browser_specific_settings.gecko.data_collection_permissions.required`: `["none"]`
- **Source code package for AMO review**: `.output/gcal-auto-fill-<version>-sources.zip` (generated automatically by `bun run zip:firefox`)

---

## Privacy Policy

**Privacy Policy File**: [PRIVACY.md](PRIVACY.md)
**Public URL** [REQUIRED before submission]: `https://github.com/harunonsystem/gcal-auto-fill/blob/main/PRIVACY.md` (or GitHub Pages URL once enabled; replace the `TBD` support email placeholder before publishing).

---

## Distribution & Anonymous Developer Profile (Stage 1)

- **Visibility**: Public (Free)
- **Trader Status (CWS EU DSA)**: **Non-Trader** (Stage 1 is 100% free with zero in-app purchases, subscriptions, or external checkout links; do NOT add monetization without revisiting CWS physical-address and EU DSA Trader rules)
- **Publisher Name**: `harunonsystem`
- **Developer Account (CWS)**: Dedicated brand Google account with 2FA (NOT a personal Gmail; irreversible after registration, $5 one-time fee)
- **Contact Email**: `TBD` — dedicated non-personal support email or domain alias (publicly shown on CWS listing)
- **Support URL**: `https://github.com/harunonsystem/gcal-auto-fill/issues`
- **Homepage URL**: `https://github.com/harunonsystem/gcal-auto-fill`

---

## Version History

| Version | Date | Changes | Status |
| --- | --- | --- | --- |
| 0.0.4 | 2026-12-31 | Store-ready prep: true PNG icons, Cancel button + i18n + dark mode on confirm toast, minimal permissions, Firefox AMO `gecko.id` & `data_collection_permissions`, `PRIVACY.md` | Draft |

---

## Pre-Publish Checklist (Owner Manual Gate)

- [ ] Replace `TBD` support email in `PRIVACY.md` and `CHROMEWEBSTORE.md` before store submission
- [ ] Verify unpacked `.output/chrome-mv3` and `.output/firefox-mv2` live on current `https://calendar.google.com` event creation pages
- [ ] Capture 1280×800 PNG screenshots with a test Google account (zero PII)
- [ ] Register dedicated brand CWS developer account ($5) and free AMO developer account
- [ ] Upload `.output/gcal-auto-fill-<version>-chrome.zip` to CWS (Non-Trader, Data Use = No, Privacy Policy URL live)
- [ ] Upload `.output/gcal-auto-fill-<version>-firefox.zip` + `.output/gcal-auto-fill-<version>-sources.zip` to AMO (include build command `bun install --frozen-lockfile && bun run zip:firefox`)
