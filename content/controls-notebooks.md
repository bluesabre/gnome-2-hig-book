---
title: "Tabbed Notebooks"
description: "Use tabbed notebooks to show related information in one window: tab labels, the number of pages, and status indicators."
url: "/controls-notebooks.html"
division: "sect1"
heading: "Tabbed Notebooks"
headingClass: "sect1 title"
anchor: "controls-notebooks"
---
A tabbed notebook control is a convenient way of presenting related information in the same window, without having to display it all at the same time. It is analagous to the divider tabs in a ring binder or a file cabinet.

{{< figure label="Figure 6-23" title=`A typical notebook control with three tabs` >}}
![A typical notebook control with three tabs](images/controls-notebook.png)
{width="341"}
{{< /figure >}}

{{< list kind="ul" title=`Guidelines` >}}
- Do not put too many pages in the same notebook. If you cannot see all the tabs without scrolling or splitting them into multiple rows, you are probably using too many and should use a list control instead. See the [example below](controls-notebooks.html#controls-too-many-tabs).

- Label tabs with [header capitalization](design-text-labels.html#layout-capitalization), and use nouns rather than verbs, for example <span class="guilabel">Font</span> or <span class="guilabel">Alignment</span>. Try to keep all labels in a notebook the same general length.

- Do not assign access keys to tab labels, as this means you cannot use those access keys for any other control on *any* of the notebook pages without conflict. Even if you are able to assign access keys that would not conflict, it is better not to as it may be impossible to avoid the conflict when your application is translated to other languages. Assign an access key to every other control on each page, however.

- Do not design a notebook such that changing controls on one page affects the controls on any other page. Users are unlikely to discover such dependencies.

- If a control affects only one notebook page, place it on that notebook page. If it affects every page in the notebook, place it outside the notebook control, for example beside the window's <span class="guibutton">OK</span> and <span class="guibutton">Cancel</span> buttons.

- Use tabs that are proportional to the width of their labels. Don't just set all the tabs to the same width, as this makes them harder to scan visually, and limits the number of tabs you can fit into the notebook without scrolling. For example:

  {{< figure label="Figure 6-24" title=`Fixed- and proportional-width tabs (preferred)` >}}
![Fixed- and proportional-width tabs (preferred)](images/controls-notebook-tabs.png)
{width="475"}
{{< /figure >}}

- Although the contents of each page in a notebook will take up a different amount of space, do not use larger than normal spacing around the controls in the "emptier" pages, and do not center the controls on the page.

- If your tab labels include icons, choose whether or not to show the icons at runtime based on the user's preference in the GNOME Menus and Toolbars desktop preferences dialog. Always show the text part of the label, however.
{{< /list >}}

If you have more than about six tabs in a notebook, use a list control instead of tabs to switch between the pages of controls. For example:

{{< figure id="controls-too-many-tabs" label="Figure 6-25" title=`Use of list control where there would be too many tabs to fit comfortably in a notebook` >}}
![Use of list control where there would be too many tabs to fit comfortably in a notebook](images/controls-notebook-list.png)
{width="370"}
{{< /figure >}}

As in this example, place the list control on the left-hand side of the window, with the dynamic portion of the window immediately to its right.

{{< autotoc node="controls-notebooks" >}}

## 6.16.1. Status Indicators {#controls-tab-status}

In some tabbed windows, such as preference windows, it might be desirable to indicate the status of a particular tab. This can be used to notify the user that a web page that is still loading or has been loaded, a new message is waiting in a particular instant messasing conversation, or that a document has not been saved. Such a status indicator should be an icon that is placed directly to the left of the tab label. Additionally, the tab label's color might be changed to indicate a certain status. Do not simply rely on a different coloring scheme for status indication.
