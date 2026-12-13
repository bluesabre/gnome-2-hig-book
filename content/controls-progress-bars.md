---
title: "Progress Bars"
description: "Time-remaining, typical-time and indeterminate progress bars: which to use and how to label them."
url: "/controls-progress-bars.html"
division: "sect1"
heading: "Progress Bars"
headingClass: "sect1 title"
anchor: "controls-progress-bars"
---
Progress bars are visual indicators of the progress of a task being carried out by the application, and provide important [feedback](feedback-types.html). For information on using a progress bar within a progress window, see [Section 3.5 ― Progress Windows](windows-progress.html).

You can use two main types of progress bars in your application— measured-progress bars and indeterminate-progress bars (the kind that bounce back and forth). In addition there are are three types of measured progress bars.

{{< list kind="ul" title=`Guidelines` >}}
- Always use a measured progress bar when the length of a task can be precisely or approximately predicted. Otherwise, use an [indeterminate progress indicator](controls-progress-bars.html#indeterminate-progress) or a [checklist window](feedback-types.html#progress-checklists).
- Ensure that a measured-progress bar measures an operation's total time or total work, not just that of a single step. An exception is a progress bar that measures the total time or work of the current step in a progress checklist.
{{< /list >}}

{{< autotoc node="controls-progress-bars" >}}

## 6.17.1. Time-remaining Progress Indicator {#time-remaining}

An animation consisting of a bar whose changing length indicates how much time remains in an operation, and text stating how much time remains before the operation will be complete. Time-remaining bars are the most useful type of progress bar.

{{< figure label="Figure 6-26" title=`A simple 'time remaining' progress bar` >}}
![A simple 'time remaining' progress bar](images/controls-progress-time.png)
{width="386"}
{{< /figure >}}

Use a time-remaining bar if your application will display an initial estimate of an operation's remaining time and then periodically display updated estimates. Each updated estimate should be based on changes that have occurred and that will cause the operation to finish more quickly or more slowly. If the operation will finish more slowly, your application can display an updated estimate that is greater than the estimate previously displayed.

## 6.17.2. Typical-time Progress Indicator {#typical-time}

A bar whose changing length indicates how much time remains if an operation takes as long as it typically does. Typical-time bars are the least precise type of measured-progress bar, but they are more useful than indeterminate-progress bars.

{{< figure label="Figure 6-27" title=`A simple 'typical time remaining' progress bar` >}}
![A simple 'typical time remaining' progress bar](images/controls-progress-typical.png)
{width="385"}
{{< /figure >}}

For some operations, you cannot estimate the time remaining or the proportion of work completed. However, if you can estimate the typical time for that operation, you can provide feedback with a typical-time bar.

If your application overestimates the completed amount of work, the length of the bar can indicate "almost complete" until the operation is complete. If your application underestimates how much work is complete, the application can fill the remaining portion of the bar when the operation is complete.

## 6.17.3. Indeterminate-progress indicator {#indeterminate-progress}

An animated bar indicating only that an operation is ongoing, not how long it will take. One example is the "throbber" in a web browser. Indeterminate-progress bars are the least precise type of progress bar.

{{< figure label="Figure 6-28" title=`A simple 'indeterminate time' progress bar; the slider moves from left-to-right and back again until the operation is complete` >}}
![A simple 'indeterminate time' progress bar; the slider moves from left-to-right and back again until the operation is complete](images/controls-progress-indeterminate.png)
{width="409"}
{{< /figure >}}

Use an indeterminate-progress bar to provide feedback only for operations whose duration you cannot estimate at all.
