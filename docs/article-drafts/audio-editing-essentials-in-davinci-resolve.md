# Audio Editing Essentials in DaVinci Resolve

- Slug: `audio-editing-essentials-in-davinci-resolve`
- Author: Krishna Ale Magar
- Updated: 2026-12-08
- Excerpt: Clean up dialogue, balance it with music and set final loudness in DaVinci Resolve, with starting settings, a worked example and common fixes.

---

Viewers will forgive a slightly soft picture sooner than speech they cannot follow. You do not need a sound studio to fix most problems. You need to work in a sensible order and use your ears.

This guide covers dialogue cleanup, levels, music and export in DaVinci Resolve. Menu names can differ between versions, and some tools are only in the paid DaVinci Resolve Studio.

## The two places to work on audio

- **Edit page (Shift+4):** good for cutting, simple volume changes and fades.
- **Fairlight page (Shift+7):** Resolve's audio workspace, with a mixer, meters and track effects.

Use closed-back headphones if you can, then check the result on a phone speaker.

## Work in this order

1. Cut out mistakes and long pauses.
2. Reduce noise.
3. Even out the voice.
4. Add music and effects.
5. Set the final loudness.

Changing the order often means doing a step twice.

## Organise your tracks

Give each kind of sound its own track and name it: **Dialogue**, **Music**, **Effects** and **Room tone**. This lets you change all the music at once without touching speech.

[SCREENSHOT: Fairlight page with four named tracks and the mixer visible]

## Cut cleanly

Split a clip at the playhead with **Ctrl+B** (Windows) or **Cmd+B** (Mac), then delete the unwanted part. Zoom in and cut during a quiet gap rather than in the middle of a word.

To prevent clicks at a cut, hover over the top corner of the clip and drag the small **fade handle** inward. A very short fade is usually enough for speech.

## Reduce noise

First, record at least five seconds of silence in the room when you film. This sample is called room tone, and it also fills gaps left by your cuts.

To reduce steady noise such as a fan:

1. Open the **Effects** library and find **Noise Reduction** among the Fairlight FX.
2. Drag it onto the dialogue clip or track.
3. Use **Manual** mode, select **Learn** and play a section with only the noise. Turn Learn off again.
4. Play speech and increase the reduction until the noise stops distracting you.

Do not try to remove every trace. Too much reduction makes voices sound watery or hollow.

DaVinci Resolve Studio also has **Voice Isolation**, which is not available in the free version. Resolve includes a **Dialogue Leveler** that helps even out loud and quiet speech [VERIFY: where it appears in the current version].

## Set dialogue levels

Select a clip and drag the volume line up or down, or change **Volume** in the Inspector.

To bring clips to a similar starting level, select them, right-click and choose **Normalize Audio Levels**.

A common starting point is dialogue peaks between about **-12 and -6 dBFS** on the meters. Peaks must stay below 0 dBFS, or the sound distorts.

## Add EQ and compression gently

Open the track's controls in the Fairlight mixer.

**EQ** changes the balance of low and high sounds:

- Add a high-pass filter at around **80 Hz** to reduce rumble from traffic or handling.
- If the voice sounds boxy, try a small cut somewhere around 300 to 500 Hz.

**Compression** narrows the gap between loud and quiet:

- Start with a ratio of about **3:1**.
- Lower the threshold until the meter shows roughly **3 to 6 dB** of gain reduction on loud words.

These are starting points, not rules. Switch each effect off and on to confirm it improves the voice.

## Balance music under speech

Music should support the voice, not compete with it. Lower the music until you can follow every word comfortably, often around **15 to 20 dB below** the dialogue.

For a simple approach, add keyframes to the music volume: lower it just before someone speaks and raise it after. On the Edit page, **Alt-click** (Option-click on Mac) the volume line to add a keyframe.

You can also lower music automatically with ducking tools on the Fairlight page, using sidechain compression or a ducker effect [VERIFY: steps for the current version].

Use only music you are licensed to use. Check the terms for commercial work and for the platform you publish on.

## Check loudness

Peak level shows the highest instant. **Loudness**, measured in **LUFS**, reflects how loud the whole programme seems.

- Online videos are often mixed to around **-14 LUFS** integrated.
- European broadcast delivery uses **-23 LUFS** (EBU R128).

Always follow the requirement of the platform or client. Play the whole timeline while watching the loudness meter on the Fairlight page, then raise or lower the main output.

[SCREENSHOT: Loudness meter showing the integrated value after a full playback]

## Export

Go to the **Deliver page (Shift+8)**. For online video, MP4 with **AAC** audio at **48 kHz** is a widely accepted choice. Render, then listen to the exported file from start to finish.

## Worked example: a two-minute interview

You have an interview with fan noise, uneven speech and a music track.

1. Put the interview on **Dialogue** and the music on **Music**.
2. Cut the false starts and add short fades at the cuts.
3. Apply Noise Reduction, learn the fan sound and reduce it until it no longer draws attention.
4. Normalize the dialogue clips, then fix any single quiet sentence by hand.
5. Add the 80 Hz high-pass filter and light compression.
6. Lower the music under speech and bring it up at the start and end.
7. Play the full video, check loudness and adjust the main level.
8. Export, then listen once on headphones and once on a phone.

[INSTRUCTOR TIP: Krishna, describe a real recording problem you have fixed, what worked and what you would do differently while recording.]

## Common mistakes

**Fixing a bad recording only in editing.** Move the microphone closer next time. It helps more than any effect.

**Boosting everything.** If one part is too loud, lower it instead of raising the rest.

**Letting the meters hit 0.** Clipped audio is hard to repair.

**Mixing on laptop speakers only.** You may miss noise and bass.

**Never comparing before and after.** Bypass your effects regularly.

## Frequently asked questions

### Is the free version enough for audio editing?

For cutting, levels, EQ, compression, basic noise reduction and mixing, it is enough to learn and finish many projects. Some AI tools need Studio.

### Why does my audio sound fine in Resolve but quiet online?

Check the integrated loudness. A mix with high peaks can still have low overall loudness.

### Can noise reduction remove echo?

Not well. Echo is a different problem. Record in a room with soft furnishings and keep the microphone close.

## Practice

Record one minute of speech near a fan. Follow the eight steps above and keep a copy of the original. Compare the two on headphones and note which change made the biggest difference.
