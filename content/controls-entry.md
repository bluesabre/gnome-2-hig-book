---
title: "Text Entry Fields"
description: "Guidelines for single and multi-line text entry fields: labels, validation, and the behavior of the Return and Tab keys."
url: "/controls-entry.html"
division: "sect1"
heading: "Text Entry Fields"
headingClass: "sect1 title"
anchor: "controls-entry"
---
Text entry fields are used for entering one or more lines of plain text. In GTK 2, the [GtkEntry](http://developer.gnome.org/doc/API/2.0/gtk/gtkentry.html) control is used for single-line text entry, and [GtkTextView](http://developer.gnome.org/doc/API/2.0/gtk/gtktextview.html) for multiple-line text entry.

{{< figure label="Figure 6-3" title=`Single and multi-line entry fields` >}}
![Single and multi-line entry fields](images/controls-text.png)
{width="545"}
{{< /figure >}}

{{< list kind="ul" title=`Guidelines` >}}
- Label the entry field with a text label above it or to its left, using [sentence capitalization](design-text-labels.html#layout-capitalization). Provide an access key in the label that allows the user to give focus directly to the entry field.

- Right-justify the contents of entry fields that are used only for numeric entry, unless the convention in the user's locale demands otherwise. This is useful in windows where the user might want to compare two numerical values in the same column of controls. In this case, ensure the right edges of the relevant controls are also aligned.

- When the user gives focus to an entry field using the keyboard, place the text cursor at the end of the existing text and highlight its contents (but don't overwrite the existing PRIMARY clipboard selection). This makes it easy to immediately overtype or append new text, the two most common operations performed on entry fields.

- Size text entry fields according to the likely size of the input. This gives a useful visual cue to the amount of input expected, and breaks up the dialog making it easier to scan. Don't make all the fields in the dialog the same width just to make everything line up nicely.

- In an instant-apply [property or preference window](windows-utility.html), validate the contents of the entry field when it loses focus or when the window is closed, not after each keypress. Exception: if the field accepts only a fixed number of characters, such as a hexadecimal color code, validate and apply the change as soon as that number of characters have been entered.

- Provide a static text prompt for text boxes that require input in a particular format or in a particular unit of measurement. For example:

  {{< figure label="Figure 6-4" title=`Text entry field with static text prompt` >}}
![Text entry field with static text prompt](images/controls-text-prompt.png)
{width="130"}
{{< /figure >}}

- Where possible, provide an additional or alternative control that limits the required input to the valid range. For example, provide a [spinbox](controls-spin-boxes.html) or [slider](controls-sliders.html) if the required input is one of a fixed range of integers, or provide access to a [GtkCalendar](http://developer.gnome.org/doc/API/2.0/gtk/gtkcalendar.html) control if the user has to enter a valid date:

  {{< figure label="Figure 6-5" title=`Text entry field requiring a date as input, with a button beside it to pop up a GtkCalendar control to simplify the task` >}}
![Text entry field requiring a date as input, with a button beside it to pop up a GtkCalendar control to simplify the task](images/controls-text-choose.png)
{width="298"}
{{< /figure >}}

  This is less error-prone than expecting the user to format their text input in some arbitrary format. You may still want to provide the entry field control as well, however, for expert users who are familiar with the required format.

- If you implement an entry field that accepts only keystrokes valid in the task context, such as digits, play the system warning beep when the user tries to type an invalid character. If the user types three invalid characters in a row, display an [alert](windows-alert.html) that explains the valid inputs for that textfield.

- The cursor blink rate is globally defined by the XSettings "gtk-cursor-blink" and "gtk-cursor-blink-time". Standard toolkit controls use these and they must not be altered in applications by any means. New controls with text cursors must respect these global values.
{{< /list >}}

{{< autotoc node="controls-entry" >}}

## 6.4.1. Behavior of Return key {#controls-text-return}

Normally, pressing <span class="keycap">Return</span> in a dialog should activate the dialog's default button, unless the focused control uses <span class="keycap">Return</span> for its own purposes. You should therefore set the [<span class="function">activates-default</span>](http://developer.gnome.org/doc/API/2.0/gtk/gtkentry.html#GTK-ENTRY-SET-ACTIVATES-DEFAULT) property of most entry fields to TRUE. (Note that GtkTextView does not have such a setting— pressing <span class="keycap">Return</span> always inserts a new line.).

However, if your dialog contains several entry fields that are usually filled out in order, for example <span class="guilabel">Name</span>, <span class="guilabel">Address</span> and <span class="guilabel">Telephone Number</span>, consider setting the <span class="function">activates-default</span> property on those entry fields to FALSE. Pressing <span class="keycap">Return</span> should then move focus on to the next control instead. Doing this will help prevent the user from accidentally closing the window before they have entered all the information they wanted to.

As a further safeguard, remember not to set the default button in a dialog until the minimum amount of required information has been entered, for example, both a username and a password in a login dialog. Again, in this case you should move focus to the next control when the user presses <span class="keycap">Return</span>, rather than just ignoring the keypress.

If you need to provide a keyboard shortcut that activates the default button while a GtkTextView control has focus, use <span class="keycombo"><span class="keycap">Ctrl</span>+<span class="keycap">Return</span></span>.

{{< admonition type="note" title=`Note` >}}
Gtk does not currently move focus to the next control when <span class="keycap">Return</span> is pressed and either <span class="function">activates-default=FALSE</span>, or there is no default button in the window. For now, <span class="keycap">Return</span> does nothing in these situations, so remember to implement the focus change behavior yourself.
{{< /admonition >}}

## 6.4.2. Behavior of Tab key {#controls-text-tab}

Normally, pressing <span class="keycap">Tab</span> in a single-line entry field should move focus to the next control, and in a multi-line entry field it should insert a tab character. Pressing <span class="keycombo"><span class="keycap">Ctrl</span>+<span class="keycap">Tab</span></span> in a multi-line entry field should move focus to the next control.

If you need to provide a keyboard shortcut that inserts a tab character into a single line entry field, use <span class="keycombo"><span class="keycap">Ctrl</span>+<span class="keycap">Tab</span></span>. You are unlikely to find many situations where this is useful, however.
