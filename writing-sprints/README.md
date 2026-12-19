# Writing Sprints

Independent of the Recall app. The starter bank is embedded. To add another set, create a new UTF-8 file in banks/ and append a matching entry to banks/index.json. Use a new lowercase slug, a matching filename and a unique bankId. Publish both files together, then refresh sets. Do not upload learner reports. The public catalogue contains exercises only.

Compatible with Academy v1 free-response prompts. For each question, use id, type "free", prompt and optional frame, hint, timeSeconds (1–7200, default 30). A frame can also be a second line containing an ellipsis. modelAnswer is optional and appears only on request in review. For compatibility with Recall, use the full metadata and criteria in the example bank. A private JSON can instead be loaded from the device without publication.

The timer runs through backgrounding and reload. The next question only starts on request. One session at a time is stored in localStorage where available. Use one tab. Save TXT before starting over. For statistics, every 20 seconds of drafting and at lock the app records cumulative words and edits. Gaps measure time between input events, including idle time at the end. No grading or transmission of answers.
