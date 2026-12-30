# Dojo Demo Terminal Ordering Portal

A streamlined demo terminal ordering website modelled on the **PC Card Machines: Demo or Returns** Google Form, restricted exclusively to verified **`@dojo.tech`** and **`@paymentsense.com`** Google accounts, and linked to your **[Dojo Demo Terminal Orders Google Sheet](https://docs.google.com/spreadsheets/d/1wRVjDAn3ZZSZzAEQX6TMC3m_Z07OIW0fVVUsz8xFWjo/edit)**.

---

## Automated Post-Order Fulfilment Workflows

1. **UK (`GB`) & Ireland (`IE`) — Automated Prolog Email + CSV Attachment:**
   - The moment a UK or ROI order is placed, `GoogleSheetBackend.gs` exports the order into the exact **Prolog Demo Ordering B2C CSV** (`Row 1: B2C Template one order per row`, `Row 2: ... SKU ID - 1, Quantity - 1`) and **automatically sends an email with that `.csv` attached** to:
     - **To:** `dojoam@prolog.co.uk`
     - **CC:** `michelle.saxton@prolog.co.uk, integrations@dojo.tech, logistics@dojo.tech`
   - Marks the row `Ordered` in `Demo Orders` and logs the dispatch timestamp.
2. **Italy (`IT`) & Spain (`ES`) — Zero-Touch Automatic Hive Upload (with CSV Fallback):**
   - **Automatic Hive API Upload (Recommended):** Once you add your Hive API Token via **`⚡ Dojo Demo Portal → 🔑 Set Hive API Token`** in the Google Sheet menu (`Settings → Sales channels → Hive API` inside Hive), [GoogleSheetBackend.gs](GoogleSheetBackend.gs) pushes every `IT` / `ES` order **straight into Hive automatically** via `POST https://app.hive.app/merchant_api/v2/orders`, logs the returned Hive Order ID, marks the row `Ordered` / `Completed`, and emails confirmation to `logistics@dojo.tech` — no manual file import needed!
   - **Automatic CSV Fallback:** If no Hive API token is configured yet (or if Hive returns an error), the portal automatically downloads `<OrderRef>_Hive_International_B2C.csv`, emails it to `logistics@dojo.tech` (CC `charlie.fraser@paymentsense.com`), and displays a 1-click **`🚀 Open Hive File Import Page ↗`** button (`https://portal.hive.app/orders/file-import`).
3. **Editable Recipients (`Automation Settings` Tab):**
   - `GoogleSheetBackend.gs` automatically creates an **`Automation Settings`** tab in your Google Sheet so you can view, toggle, or edit recipient email addresses anytime without touching code.

---

## Step 1: Connect Google Sheet & Automated Emails (60 Seconds)

1. Open **[Dojo Demo Terminal Orders](https://docs.google.com/spreadsheets/d/1wRVjDAn3ZZSZzAEQX6TMC3m_Z07OIW0fVVUsz8xFWjo/edit)** → **Extensions → Apps Script**.
2. Paste **`GoogleSheetBackend.gs`** (or click **Connect & Auth → Copy GoogleSheetBackend.gs Code** in the portal) into `Code.gs` and press **Ctrl+S**.
3. Click **Deploy → New deployment → Web app** (and click **Authorize access** when prompted so Google Apps Script can write to Sheets & send automated Prolog/Logistics emails):
   - **Execute as:** `Me` (`charlie.fraser@paymentsense.com`)
   - **Who has access:** `Anyone within PaymentSense Ltd` *(covers both `@paymentsense.com` and `@dojo.tech` accounts)*
4. Copy the **Web App URL**, open **Connect & Auth** at `http://localhost:8770`, paste the URL, and click **Save Configuration**.
   - Saving updates `data/config.json` on disk so that when you publish to **GitHub Pages**, every colleague opening your GitHub Pages link is automatically connected to Google Sign-In & your Google Sheet!

---

## Step 2: Publish to GitHub Pages (Live Web Link)

This folder is already pre-configured for **GitHub Pages** (includes `.nojekyll`, `.gitignore` protecting local `data/orders.json` from ever being uploaded, and `.github/workflows/deploy-pages.yml` for automatic deployment, plus automatic hiding of the Localhost Test Sandbox on live domains).

### Option A — Upload via GitHub in Browser (No Git CLI Needed, ~2 Minutes)
1. Go to **https://github.com/new**, name your repository (e.g. `dojo-demo-ordering`), and click **Create repository**.
2. Click **uploading an existing file**, drag in the files from `C:\Users\CharlieFraser\Documents\Demo-Ordering` (`index.html`, `styles.css`, `app.js`, `.nojekyll`, `README.md`, and the `data/config.json` file), and click **Commit changes**.
3. In your repository on GitHub, click **Settings → Pages**:
   - Under **Build and deployment → Source**, select **Deploy from a branch**, pick **`main`** and **`/ (root)`**, and click **Save**.
4. Within ~60 seconds your live site will be published at **`https://<your-github-username>.github.io/dojo-demo-ordering/`**!

### Option B — Push Directly from Antigravity
Add the **GitHub** plugin in Antigravity and ask me to create the repository and enable GitHub Pages for you automatically.

---

## Supported Models & Automatic SKU Mapping

| Display Model | Hardware Description | Prolog / Hive SKU |
| :--- | :--- | :--- |
| **Dojo Go** | Dojo Go / A920 | `DOJO-A920-L920BM` |
| **Dojo Max (Black)** | Dojo Go MAX / A920MAX | `DOJO-A920MAX-BLACK` |
| **Dojo Max (White)** | Dojo Go MAX / A920MAX | `DOJO-A920MAX-WHITE` |
| **Dojo Duo** | Dojo Duo | `DOJO-DUO-MP5` |
| **Dojo Pocket** | Dojo Pocket / Mobi Go V2 Pocket | `DOJO-POCKET-V2` |
| **Dojo Wired** | Dojo Wired / Wired | `A35-DOJO` |
