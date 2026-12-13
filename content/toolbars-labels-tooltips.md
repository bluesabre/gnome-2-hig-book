---
title: "Labels and Tooltips"
description: "Give toolbar controls short verb labels, priority text beside important buttons, and a descriptive tooltip for every control."
url: "/toolbars-labels-tooltips.html"
division: "sect1"
heading: "Labels and Tooltips"
headingClass: "sect1 title"
anchor: "toolbars-labels-tooltips"
---
Most controls that appear on your toolbar will require a text label that appears on, below or beside it. Keep this description as short as possible, preferably a single verb. For example, <span class="guibutton">Open</span> or <span class="guibutton">Undo</span>.

Every control that appears on your toolbar should have a tooltip, whether or not that control has an associated text label. The tooltip should be a concise description of the control, but should provide more information than its text label where possible. For example, <span class="guilabel">Open an existing document</span>, or <span class="guilabel">Undo last operation</span>.

{{< list kind="ul" title=`Guidelines` >}}
- For buttons that correspond directly to menu items, make the text label the same as the menu item, but without any trailing ellipsis. For example, <span class="guibutton">Open</span>, <span class="guibutton">Save</span>.

- Do not provide access keys for toolbar buttons. Since toolbars are in the same keyboard focus context as the menubar, it would be too difficult to provide unique access keys for every menu title and toolbar control. Toolbars are primarily intended as a shortcut for mouse users, although they are keyboard-navigable for accessibility reasons.

- If your toolbar is configured to show labels below button icons, show a label for every control on the toolbar. For example:

  {{< figure label="Figure 5-3" title=`Toolbar with labels under all buttons` >}}
![Toolbar with labels under all buttons](images/toolbars-labels-below.png)
{width="381"}
{{< /figure >}}

- If your toolbar is configured to show labels beside button icons rather than below them (using the "priority text" setting), do not show labels for every button. Show labels only for the buttons that will be most-frequently used. Choose no more than four such icons on any one toolbar, otherwise the effect will be diluted and the toolbar will become very wide. For example:

  {{< figure label="Figure 5-4" title=`Toolbar with "priority text" labels beside the first few buttons only` >}}
![Toolbar with "priority text" labels beside the first few buttons only](images/toolbars-labels-beside.png)
{width="459"}
{{< /figure >}}

  If you are unsure which buttons will be most frequently used, choose the first few buttons on your toolbar and provide labels for those only.

- Ensure all toolbar controls have tooltips. The tooltip should be more descriptive than the corresponding menu item, if it has one, but still concise. For example, <span class="guilabel">Create new document</span> for the <span class="guibutton">Open</span> toolbar button. Use sentence capitalization for tooltips—see [Section 8.3.2 ― Capitalization](design-text-labels.html#layout-capitalization) for more information.
{{< /list >}}
