# How to Automate Repetitive Business Tasks with AI

- Slug: `how-to-automate-repetitive-business-tasks-with-ai`
- Author: Kushal Poudel
- Updated: 2026-12-08
- Excerpt: Pick the right task, automate it safely and keep a person in charge, with a worked enquiry-handling example and a checklist for small businesses.

---

Small businesses lose hours to copying details between apps, answering the same questions and building the same report. Some of this can be automated. Not all of it needs AI.

This guide helps you choose a task, build a simple workflow and avoid the usual traps.

## Rules or AI?

**Rule-based automation** follows fixed instructions: "When a form is submitted, add a row to a spreadsheet." It behaves the same way every time.

**AI** helps when input varies: reading a free-text message and suggesting what it is about, or drafting a reply.

Use rules wherever you can. Add AI only for the step that needs interpretation. Rules are cheaper to test and easier to trust.

## Choose the first task

A good candidate:

- Happens often
- Follows the same steps
- Has clear input and output
- Causes limited harm if something goes wrong

Good first tasks include logging enquiries, sending booking confirmations and reminding people about appointments.

Avoid starting with refunds, hiring decisions, legal advice, medical advice or anything that moves money without a person checking.

## Write the steps down

Before touching any tool, list what happens now:

1. Customer sends a message.
2. Someone reads it.
3. They copy the name and phone number into a sheet.
4. They reply.
5. They remember to follow up.

If different staff do it differently, agree one way first. Automating confusion only spreads it faster.

## Tools to consider

- **Built-in features first.** Email filters, canned replies and spreadsheet formulas solve many problems at no extra cost. In Gmail, open the search options in the search bar and choose **Create filter**.
- **Forms.** Google Forms collects details in a consistent format and saves responses to a Google Sheet.
- **Connectors.** Services such as Zapier or Make pass information between apps when something happens.
- **AI assistants.** Tools such as ChatGPT or Claude can draft replies and summarise text, either by hand or inside a workflow.

Features and prices change, so check current plans before relying on them.

## Worked example: handling course enquiries

A training centre receives enquiries and wants none forgotten.

**Step 1: collect consistently.** Make a form asking for name, phone, course of interest and question. Responses go to a sheet.

**Step 2: confirm automatically.** Send a short, fixed message: "Thank you. We will reply within one working day." Only promise a time you can keep.

**Step 3: add tracking columns** to the sheet: **Status**, **Owner** and **Follow-up date**.

**Step 4: draft with AI.** For each question, a staff member asks an assistant to draft a reply using only your approved course information:

> Write a short, polite reply to the question below. Use only the course details provided. If the answer is not there, say we will check. Do not promise discounts, jobs or results.

**Step 5: a person reviews and sends.** They correct names, dates and prices.

**Step 6: review weekly.** Which questions repeat? Add those answers to your website.

This saves typing and prevents lost enquiries, while a person remains responsible for what customers are told.

[INSTRUCTOR TIP: Kushal, add a real repetitive task you or a student automated, and what did not work the first time.]

## Test before trusting

Try the workflow with made-up examples, including awkward ones:

- A missing phone number
- A message in Nepali, or mixed languages
- An angry complaint
- The same form sent twice
- A question you cannot answer

Decide what should happen in each case. Run the old and new methods side by side for a short period.

## Keep data safe

- Collect only what you need and say why.
- Limit who can open the sheet.
- Use two-step verification on accounts.
- Check how each tool stores and uses data before sending customer details to it.
- Delete information you no longer need, following the law where you operate.

## Plan for failure

Automations break quietly: a form field is renamed or a login expires. So:

- Turn on error notifications.
- Name one person responsible.
- Keep a manual method written down.
- Check a few records every week.

## Measure the result

Compare before and after: time spent, replies sent on time and mistakes found. Include the time needed to review and maintain the workflow. If it costs more than it saves, simplify it or switch it off.

## Two more small automations to try

**Payment reminders.** Keep a sheet with customer name, amount, due date and paid status. Use conditional formatting (**Format > Conditional formatting** in Google Sheets) to highlight rows that are overdue. A custom formula such as `=AND($C2<TODAY(),$C2<>"",$D2<>"Yes")` works when the due date is in column C and the paid status is in column D. A person then checks the highlighted rows and sends the reminders. This needs no AI at all.

**Weekly summary.** Collect sales or enquiries in one sheet and build a pivot table with **Insert > Pivot table**. The totals update from your data, so nobody recounts them by hand. You can ask an assistant to word a short summary from those totals, but copy the numbers from the sheet and check them, because a rewritten summary can change a figure.

Both examples follow the same pattern: the data lives in one place, a fixed rule does the repetitive part and a person makes the decision.

## Common mistakes

**Automating a rare task.** The setup may never pay back.

**Letting AI send unchecked replies.** One wrong price can cost trust and money.

**Building one huge workflow.** Start with two or three steps.

**Not telling staff.** Explain what changes and what they still own.

**Hiding the human.** Give customers a clear way to reach a person.

## Frequently asked questions

### Do I need to know programming?

Not for simple workflows. Forms, filters and connector services use menus.

### Will automation replace my staff?

It can remove repetitive steps. Decide what better work people will do with the time, and talk with them about it.

### Where should a very small business start?

Start with one form and one automatic confirmation. Add more only when that works reliably.

## Your first step

Write down one task you did three or more times this week. List its steps and mark which follow a fixed rule. That list is your first automation plan.
