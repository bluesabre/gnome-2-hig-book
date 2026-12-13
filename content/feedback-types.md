---
title: "Types of Visual Feedback"
description: "Pointer feedback and progress animations, progress bars, progress windows versus the statusbar, and checklist windows."
url: "/feedback-types.html"
division: "sect1"
heading: "Types of Visual Feedback"
headingClass: "sect1 title"
anchor: "feedback-types"
---
You can use two types of visual feedback for operations in your application— pointer feedback and progress animations.

{{< autotoc node="feedback-types" >}}

## 7.4.1. Pointer Feedback {#pointer-feedback}

Pointer feedback changes the shape of the pointer. For example, a busy pointer indicates that an operation is in progress and that the user cannot do other tasks. A busy-interactive pointer indicates that an operation is in progress but the window is still interactive.

{{< figure label="Figure 7-1" title=`Busy pointer (left) and Busy-Interactive pointer (right)` >}}
![Busy pointer (left) and Busy-Interactive pointer (right)](images/feedback-pointers-busy.png)
{width="58"}
{{< /figure >}}

## 7.4.2. Progress Animations {#progress-animations}

Progress animations show either how much of an operation is complete, or only that an operation is ongoing. Normally, these take the form of either a progress bar or a progress checklist.

{{< list kind="ul" title=`Guidelines` >}}
- When displaying a progress animation, open it as soon as possible after you know it is required, and close it automatically as soon as the associated operation is complete.
- Use a measured-progress bar if your application can estimate either how long the operation will take, or what proportion of the operation is complete.
- If your application can make neither estimate, and the operation only has one step, use an [indeterminate-progress bar](controls-progress-bars.html#indeterminate-progress). For operations with two or more steps, use a [progress checklist](feedback-types.html#progress-checklists) that dynamically displays a check mark for each completed step.
{{< /list >}}

{{< autotoc node="feedback-types#progress-animations" >}}

### 7.4.2.1. Progress Bars {#progress-bars}

For information on different types of progress bars and when to use them see [Section 6.17 ― Progress Bars](controls-progress-bars.html).

{{< autotoc node="feedback-types#progress-bars" >}}

#### 7.4.2.1.1. Progress Windows vs. the Statusbar {#progress-windows-vs-status-bar}

In an application where the [primary windows](windows-primary.html) contain a [status bar](controls-status-bars.html) (which in turn contains a progress bar), it will often be the case that an operation's feedback could be presented in either the statusbar or a [progress window](windows-progress.html). A rule of thumb is to use the statusbar when an operation is expected to take fewer than ten seconds, otherwise use a progress window. However, do consider the following when choosing between the two:

- Opening a new window, particularly when an operation is short, can needlessly disrupt the user's workflow.
- Progress windows can convey more information.
- Multiple progress windows can be open at once, whereas only a single operation can be presented in a statusbar.
- Progress windows provide a <span class="guibutton">Cancel</span> button.

### 7.4.2.2. Checklist Windows {#progress-checklists}

A checklist window shows the sequence of stages in an operation. See [Section 3.5.1 ― Checklist Windows](windows-progress.html#progress-window-checklists).

{{< figure label="Figure 7-2" title=`A Checklist Window` >}}
![A Checklist Window](images/feedback-checklist-running.png)
{width="336"}
{{< /figure >}}
