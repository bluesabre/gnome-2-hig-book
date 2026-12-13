---
title: "Allowing Interruptions"
description: "Let users stop long-running commands with a Stop or Cancel button or Esc, even when the command's effects cannot all be undone."
url: "/feedback-interrupting.html"
division: "sect1"
heading: "Allowing Interruptions"
headingClass: "sect1 title"
anchor: "feedback-interrupting"
---
Users sometimes need to stop a command— for example, because it is taking too long. Your application should let users stop commands in progress, even if stopping a command cannot undo or "roll back" all the command's effects.

{{< list kind="ul" title=`Guidelines` >}}
- Place a <span class="guibutton">Stop</span> or <span class="guibutton">Cancel</span> button, which can also be activated by pressing <span class="keycap">Esc</span>, near the progress animation for the interruptable command.
- Label the button <span class="guibutton">Cancel</span> if the whole operation can be cleanly abandoned with no side effects, leaving the system in the state it was in prior to the operation beginning. Terminate the command immediately when the user presses this button.
- Label the button <span class="guibutton">Stop</span> if the command can be interrupted, but its effects up to that point cannot (or should not) be reversed. When the user presses this button, open an alert box that warns of the potential side effects of stopping the command. The alert box should have only two buttons: one for continuing the command's processing, and one for immediately terminating it.
{{< /list >}}

Alternatively, you can place the <span class="guibutton">Stop</span> or <span class="guibutton">Cancel</span> button near the control with which the user issued the command that needs to be stopped. Place the button here only if:

- There is no progress animation for the command, or
- The progress animation is in a window's status area or in another location that lacks space for a <span class="guibutton">Stop</span> or <span class="guibutton">Cancel</span> button.

In the alert box that appears after pressing a <span class="guibutton">Stop</span> button, ensure the message and button labels in the alert box are specific and precise. Ambiguous button labels can cause users to terminate or continue a command unintentionally. For example, use:

{{< verbatim class="screen" >}}
Continue deleting files? <span class="guibutton">[Continue Deleting]</span>
    <span class="guibutton">[Stop Deleting]</span>
{{< /verbatim >}}

rather than

{{< verbatim class="screen" >}}
Operation interrupted, continue? <span class="guibutton">[Yes]</span>
    <span class="guibutton">[No]</span>
{{< /verbatim >}}

since in the latter example, it is not clear whether pressing <span class="guibutton">Yes</span> would continue the operation or continue the interruption (i.e. cancel the operation).
