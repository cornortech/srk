# Master Pages in Adobe InDesign Explained

- Slug: `master-pages-in-adobe-indesign-explained`
- Author: Kushal Poudel
- Updated: 2026-12-08
- Excerpt: InDesign now calls master pages "parent pages". Learn to create them, add automatic page numbers and running headers, and override items safely.

---

Imagine a 40-page report with the same footer, margins and page number position on every page. Building these by hand takes a long time, and one change means 40 edits. Parent pages solve this.

Adobe renamed **master pages** to **parent pages**. Older tutorials and many designers still say "master pages". They are the same feature. This guide uses the current name.

## What is a parent page?

A parent page is a background layout. Anything you put on it appears on every document page that uses it. Typical items are:

- Page numbers
- Headers and footers
- Logos
- Column guides and margins
- Repeated lines or colour blocks

Change the parent once and all its pages update.

## Open the Pages panel

Choose **Window > Pages** (F12). Parent pages sit in the top section and document pages below. A new document starts with **A-Parent**. The small letter on a document page thumbnail shows which parent it uses.

Double-click **A-Parent** to edit it. Check the page name at the bottom of the window so you know whether you are on a parent or a document page.

[SCREENSHOT: Pages panel showing A-Parent above the document pages]

## Add automatic page numbers

1. Double-click the parent page.
2. Draw a small text frame where the number should go with the **Type tool (T)**.
3. Choose **Type > Insert Special Character > Markers > Current Page Number**. The shortcut is Alt+Shift+Ctrl+N on Windows or Option+Shift+Cmd+N on Mac.
4. The frame shows the letter **A**. On document pages it shows the real number.
5. Style it, and repeat on the other side of the spread for facing pages.

Do not type "1". Typed numbers stay the same on every page.

## Add a section name or running header

For a chapter name that you set by hand:

1. Choose **Layout > Numbering & Section Options** on the first page of the section and type a **Section Marker**.
2. On the parent, insert **Type > Insert Special Character > Markers > Section Marker**.

For a header that picks up the latest heading automatically, use **Type > Text Variables > Define**. Create a **Running Header (Paragraph Style)** variable that follows your heading style, then insert it on the parent. The headings must use that paragraph style for this to work.

## Create more than one parent

Different page types need different layouts. Open the Pages panel menu and choose **New Parent**. Give it a clear name such as "Chapter opener".

You can set a new parent to be **based on** an existing one. It inherits everything, such as page numbers, and adds its own changes. This avoids repeating the same footer in several places.

To apply a parent, drag its thumbnail onto a document page, or choose **Apply Parent to Pages** from the panel menu and enter a range such as 5–12. To remove all parent items from a page, apply **[None]**.

## Change one item on one page

Parent items cannot be selected normally on document pages. To edit one for a single page, hold **Ctrl+Shift** (Cmd+Shift on Mac) and click it. This is called **overriding**.

An overridden item is partly separate from its parent. Override only what you need, because many overrides make a document hard to update.

To cut the link completely, select the item and choose **Detach Selection From Parent** from the Pages panel menu.

## Use a primary text frame for long documents

If your document is mostly flowing text, add a text frame on the parent and turn on its **primary text frame** icon, at the side of the frame. Text can then flow through pages more predictably, and applying a different parent moves the text into the new frame.

## Worked example: a course handbook

You are making a 12-page handbook.

1. Create an A4 document with Facing Pages on, 12 pages and margins of 18 mm.
2. On **A-Parent**, add page numbers at the outer bottom corners and the handbook title at the inner footer.
3. Add two column guides with **Layout > Margins and Columns**.
4. Create **B-Opener**, based on A, with a coloured band across the top for section starts.
5. Apply B to pages 3, 7 and 11.
6. Add section markers so the footer shows the current section name.
7. Check pages by pressing **W** for preview.

Now move the page numbers on A-Parent. Both regular and opener pages update.

[SCREENSHOT: Side-by-side spreads using A-Parent and B-Opener]

[INSTRUCTOR TIP: Kushal, describe how you organise parent pages on a real multi-page job and what students usually get wrong.]

## Unlock or restore a parent item

If a parent item will not move even with Ctrl+Shift or Cmd+Shift, overriding may be switched off for it. Double-click the parent, select the item and check **Allow Parent Item Overrides on Selection** in the Pages panel menu.

To undo changes on a document page, select the overridden item and choose **Remove Selected Local Overrides** from the same menu. The item follows its parent again. Check the page afterwards, because any local edit to that item will be lost.

## Common mistakes

**Page number shows "A".** That is correct on the parent. Check a document page.

**Number is hidden on some pages.** A picture or colour box on the document page may be covering it. Put page numbers on a top layer in the **Layers** panel.

**Changes do not appear.** The item may have been overridden on that page. Reapply the parent, or remove the override from the Pages panel menu.

**Editing the wrong page.** Look at the page name at the bottom of the window.

**Too many nearly identical parents.** Use "based on" and keep the set small.

## Frequently asked questions

### Can I copy parent pages to another document?

Yes. Use **Load Parent Pages** from the Pages panel menu and choose the other InDesign file.

### Can the cover have no page number?

Apply **[None]** to the cover, or use a separate parent without a number.

### How do I start numbering at 1 after the contents pages?

Select the page, open **Numbering & Section Options**, choose **Start Page Numbering At** and enter 1.

## Practice

Build a six-page booklet with two parents: one for normal pages and one for the opening page. Add automatic numbers, then change the footer font on the parent and confirm every page updates.
