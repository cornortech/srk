# A Complete Guide to Motion Graphics Templates in Premiere Pro

- Slug: `a-complete-guide-to-motion-graphics-templates-in-premiere-pro`
- Author: Krishna Ale Magar
- Updated: 2026-12-08
- Excerpt: Learn how to install, edit, time and export Motion Graphics Templates (.mogrt) in Premiere Pro, with a worked lower-third example and fixes for common problems.

---

A Motion Graphics Template is a ready-made animated graphic that you can reuse in Premiere Pro. Instead of building a name title from scratch for every video, you drag in a template, type the new name and move on. The files end in `.mogrt`.

This guide shows you how to install a template, edit it, control its timing and save your own. It uses Premiere Pro version 25 or later. In older versions, most of these tools are in a single panel called Essential Graphics.

## What is a .mogrt file?

A `.mogrt` file packages the design, the animation and a set of editable controls. The person who builds the template decides what you can change, such as the text, a colour or a logo. Everything else stays locked.

Templates can be made in After Effects or in Premiere Pro. You do not need to know After Effects to use one.

Common uses include:

- Lower thirds (the name and job title shown during an interview)
- Intro and end titles
- Captions for steps in a tutorial
- Subscribe or follow reminders

## Open the two panels you need

Premiere Pro splits this work between two panels:

- **Window > Graphics Templates** is where you find and install templates.
- **Window > Properties** is where you edit a template after adding it to your timeline.

[SCREENSHOT: Premiere Pro workspace with the Graphics Templates panel and the Properties panel both open]

## Install a template

If you downloaded a template, unzip it first. Look for the file ending in `.mogrt`.

1. Open **Window > Graphics Templates**.
2. Click the **install** icon in the upper-right corner of the panel.
3. Select your `.mogrt` file and click **Open**.

You can also drag one or more `.mogrt` files from Finder or File Explorer into the **My Templates** tab. Installed templates appear in that tab. Templates saved in your Creative Cloud Libraries are available without installing.

[SCREENSHOT: Install icon in the upper-right corner of the Graphics Templates panel]

## Add a template to your video

1. Find the template under **My Templates**.
2. Drag it onto a video track **above** your footage, usually V2.
3. Place its start where you want the graphic to appear.
4. Press the **Spacebar** to play it back.

If the template goes on the same track as your footage, it replaces that part of the video. Press **Ctrl+Z** (Windows) or **Cmd+Z** (Mac) and drag it to a higher track.

## Edit the text, colours and position

Select the template clip in the timeline, then open the **Properties** panel. You will see the controls the template author made available. These differ from one template to another.

Check these after every edit:

- **Text length.** A long job title may run outside its background box.
- **Contrast.** Light text over a bright window is hard to read.
- **Placement.** Keep text away from the frame edges. In the Program Monitor, click the wrench icon and turn on **Safe Margins**. Keep text inside the inner box.

If Premiere reports a missing font, activate it through Adobe Fonts if it is offered, or choose a replacement and check the layout again.

## Worked example: a lower third for an interview

Say you have a 1920 × 1080 interview and want to introduce the speaker.

1. Move the playhead to about three seconds after the speaker first appears. This gives viewers a moment to see the person.
2. Drag a lower-third template onto V2 at the playhead.
3. In the Properties panel, type the speaker's name on the first line and their role on the second, for example "Asha Rai" and "Wedding Photographer".
4. Set the clip to last about five seconds. Hover over its right edge in the timeline and drag.
5. Turn on Safe Margins and confirm both lines sit inside the inner box.
6. Play the section twice. On the first pass, read the text aloud. If you cannot finish before it disappears, make the clip longer. On the second, watch for the graphic covering the speaker's face or hands.

[SCREENSHOT: Finished lower third in the Program Monitor with Safe Margins turned on]

[INSTRUCTOR TIP: Krishna, how do you decide when a lower third should appear and how long it stays? Add a real example from your own work or a class.]

## Change the length without breaking the animation

Many templates animate in at the start and out at the end. A well-built template protects those two parts, so when you drag the clip longer, only the middle stretches. This feature is called **Responsive Design – Time**.

If the animation slows down or gets cut off when you change the length, the template probably has no protected intro and outro [VERIFY: behaviour with an unprotected After Effects template]. In that case, keep it close to its original length or choose another template.

## Save your own template

Once you have styled a title you like, you can reuse it.

1. Create a title with the **Type tool (T)** and style it in the Properties panel.
2. Select the graphic clip in the timeline.
3. Right-click it and choose **Export As Motion Graphics Template**. You can also use the **Graphics and Titles** menu.
4. Give it a clear name, such as `LowerThird_White_1080p`.
5. Choose where to save it: your local templates folder, another folder on your drive, or a Creative Cloud Library.
6. Click **OK**.

Save to the local templates folder if you want the template to appear in Premiere straight away. You can only export graphics created in Premiere this way. A `.mogrt` that was built in After Effects has to be changed in After Effects.

## Keep templates organised

- Put each client's or channel's templates in its own folder.
- Name files by purpose, style and size, not "title final 2".
- To show a folder from your drive in the panel, use the **plus** icon in the upper-right corner. Add the folder that directly contains the `.mogrt` files, because templates in subfolders will not appear.
- Keep a copy of the original downloads and their licence terms.

## Common mistakes

**Using a different frame shape.** A template designed for 16:9 may sit wrongly in a 9:16 vertical video. Look for a vertical version.

**Adding too many styles.** Pick one lower third and one title style for each video.

**Leaving placeholder text.** Search your timeline for "Your Name Here" before exporting.

**Checking only a still frame.** A title can look fine when paused and still move too fast to read.

**Ignoring the licence.** A free download is not always free for client or commercial work. Read the terms.

## Fix choppy playback

Detailed templates can play unevenly on slower computers. Lower the playback resolution in the Program Monitor to **1/2** or **1/4**. This affects the preview, not your export. You can also mark the section with **I** and **O**, then choose **Sequence > Render In to Out**.

When you are ready to export the video, press **Ctrl+M** (Windows) or **Cmd+M** (Mac).

## Frequently asked questions

### Do I need After Effects installed to use a .mogrt file?

No. You can install and edit templates in Premiere Pro alone. You need After Effects only if you want to change how an After Effects template was built.

### Why can't I change a colour in my template?

The author did not make that control available. Try another template, or ask the author for an editable version.

### Where can I find templates?

The Graphics Templates panel includes some, and Adobe Stock offers more. If you download from other websites, check the licence and use sources you trust.

### Can I use the same template in many videos?

Usually yes, but the template's licence decides this. Templates you created yourself are yours to reuse.

## Practice exercise

Take any short clip of a person talking. Add a lower third, change both lines of text, set it to five seconds and check Safe Margins. Then export your own version as a new template and use it on a second clip. After that, you have used the whole workflow once from start to finish.
