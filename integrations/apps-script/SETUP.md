# Lead Sheet setup (owner, ~10 minutes)

1. Open sheets.new (Google Sheets). Name it "AMBREL Leads".
2. Menu: Extensions > Apps Script. Delete the sample code, paste all of Code.gs from this folder. Save.
3. Left sidebar: Project Settings (gear) > Script Properties > Add:
   - SECRET = any long random text (keep it private, same value goes in .env.local)
   - OWNER_EMAIL = the email that should get lead alerts
   - CALENDAR_ID = optional, leave out to use your main calendar
4. Top bar: select function "setup" > Run. Approve the permission screens (Sheets, Mail, Calendar). A "Leads" tab appears.
5. Deploy > New deployment > type: Web app. Execute as: Me. Who has access: Anyone. Deploy. Copy the Web app URL.
6. In the project folder, edit .env.local:
   LEAD_WEBHOOK_URL=<the web app URL>
   LEAD_WEBHOOK_SECRET=<same SECRET>
7. Restart `npm run dev`. Send a test chat with a name + phone. A row should appear in the sheet and an email should arrive.

Without these values the site still works: leads are written to .data/leads.jsonl on your machine.
