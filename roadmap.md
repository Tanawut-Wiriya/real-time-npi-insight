# Wait Approval updates
- [x] Replace Delivery with Approval using Customer feedback in the Wait Approval popup only.
- [x] Add per-row editing restricted to Customer feedback and Remark customer feedback.
- [x] Add a passcode confirmation when saving Wait Approval changes without storing the passcode.
- [x] Connect saving to the deployed Apps Script contract; require verified read-back before reporting success.
- [ ] Verify a real authorized save to Google Sheet — requires the user to enter WRITE_TOKEN in the app; no live credential available for testing.
- [x] Keep rows in their source order after Approval changes.
- [x] Use gray highlights for recently changed Update version, Reject, and Stop Business rows.
- [x] Change the favicon to the NPI logo.

# REV Dashboard
- [x] Add a REV Dashboard using the `REVrawData` list from the shared Apps Script endpoint.
- [x] Enable REV Wait Approval edits, read-back confirmation, and isolated seven-day edit history.
- [x] Preserve the selected dashboard source from every modal entry point and reject edits without an explicit source.
- [x] Verify REV data loading and navigation in the live preview.
- [ ] Verify a real REV Wait Approval save — requires confirmation that deployed `doPost` routes the `sheet` field and a W.Customer row.

# ASML Dashboard removal
- [x] Remove the ASML Dashboard page, navigation button, and dashboard-only data wiring while preserving NPI and REV dashboards.
