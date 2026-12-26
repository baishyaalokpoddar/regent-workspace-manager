REGENT AI & WEB MANAGER 2.0.0
Windows 11 / Brave / Chrome (Manifest V3)

INSTALL OR UPGRADE
1. If V1 is installed, open its dashboard and Export backup FIRST. Keep the JSON file.
2. Extract this ZIP to a permanent folder in Documents. Do not load the ZIP itself.
3. Open brave://extensions/ (Chrome: chrome://extensions/), enable Developer mode.
4. New installation: click Load unpacked, choose the regent-workspace-manager folder containing manifest.json.
   In-place upgrade (keeps the same extension ID): after backup, replace the contents of the original unpacked V1 folder with all files from the new inner folder, without moving the original folder; click Reload on the extension card. Approve new permissions if prompted.
   Alternatively load V2 as a separate extension, import the V1 backup, verify records, and only then disable V1.
5. Pin the new extension using Brave's Extensions puzzle icon. Refresh existing AI tabs.
6. Open the dashboard. If needed, click Import backup and choose your old V1 JSON.

DAILY USE
- Supported AI conversation URLs are automatically registered: ChatGPT /c/id, Gemini /app/id (including /u/n/app/id), Claude /chat/id, Qwen /c/id, Kimi /chat/id. Known alternate routes are also recognized. Visit an existing chat, then click the extension to update it.
- ANY HTTP/HTTPS site can be saved: open it and click the extension > Save current page; or Dashboard > Add any link. Other sites are not automatically tracked. If an AI route is not detected, use the same manual saving method.
- Edit title, URL, folder, tags, status, priority, checkpoint, next action and pinned flag. Changing a URL moves that record; duplicates are rejected. Folders use / for subfolders. Rename a folder to move its descendants; deleting a folder unfiles directly assigned items, leaving subfolders intact.
- Search, platform/status/priority filters, sorting, pinned items and recent visits help locate work. Continue chat / Open link opens the saved URL. Removing a record never deletes external content.
- Settings: change workspace name, light/dark/system appearance and automatic AI tracking.

FULL BACKUP
Export backup downloads JSON containing all saved items, links, folders, tags, priorities, statuses, checkpoints, next actions, pinned flags, dates, ignored IDs and settings. Import backup accepts V1 and V2 backups.
MERGE adds missing items and folders while preserving existing records and settings. REPLACE restores the whole workspace including settings, overwriting existing manager data. Export first. This is a manager backup, not a backup of the actual AI chat transcripts or third-party website contents.

PRIVACY AND LIMITS
No external API, extra account, remote database, hosting or telemetry. Data is local to the browser profile. The extension observes URLs and titles on supported AI sites, not message contents. ActiveTab permission allows manual saving of other pages when you click the extension; it does not monitor all browsing. UnlimitedStorage permits larger local workspaces. Keep exported backups private (links and notes may be sensitive; URLs may contain tokens). Do not save sensitive sign-in links. Existing service logins remain necessary.
Automatic detection depends on recognized URL patterns and does not import entire history. Checkpoints are manual. If the website changes its URL format, save manually. Removing the extension or clearing its data may erase records; export first.

TESTING
JavaScript syntax and simulated storage/service-worker tests were run, including platform recognition, V1 migration, editing, folders, settings, restore and URL validation. Live Brave on Windows 11 and live AI site integration have not been verified in this environment.
