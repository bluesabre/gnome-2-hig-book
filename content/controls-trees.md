---
title: "Trees"
description: "When to use a tree control for hierarchical data, alternatives for novice users, and how to make trees sortable."
url: "/controls-trees.html"
division: "sect1"
heading: "Trees"
headingClass: "sect1 title"
anchor: "controls-trees"
---
A tree control allows the user to inspect, manipulate or select from a hierarchichal list of items. Trees may have one or more columns, and contain text, graphics, simple controls, or a combination of all three.

{{< admonition type="tip" title=`Use trees with care\!` >}}
Because of their complexity compared to other controls, novice and some intermediate users often have problems using and understanding tree controls. If your application is designed for that type of user, you might want to consider alternative ways of presenting the information, such as the Nautilus list or icon view, or the hierarchical browser lists found in [GNUstep's File Viewer](http://www.gnustep.it/enrico/gworkspace/viewer.html).
{{< /admonition >}}

{{< figure label="Figure 6-21" title=`A simple tree control with one level of hierarchy` >}}
![A simple tree control with one level of hierarchy](images/controls-tree.png)
{width="343"}
{{< /figure >}}

{{< list kind="ul" title=`Guidelines` >}}
- Always give tree controls a label, positioned above or to the left of the tree, in [sentence capitalization](design-text-labels.html#layout-capitalization). Provide an access key in the label that allows the user to give focus directly to the tree.

- Use column headers when:

  - the tree has more than one column
  - the tree has only one column, but the user may wish to re-order the tree. This should rarely be true of single column trees.

  In most other situations, column headers take up unnecessary space, and the extra label adds visual clutter.

- Always label column headers when used. If the column is too narrow for a sensible label, provide a tooltip for the column instead. Apart from its obvious use, this will help ensure that assistive technologies can describe the use of the column to visually impaired users.

- Consider using a check box tree for multiple-selection trees, as these make it more obvious that multiple selection is possible:

  {{< figure label="Figure 6-22" title=`A simple check box tree` >}}
![A simple check box tree](images/controls-tree-checkbox.png)
{width="349"}
{{< /figure >}}

  If you do this, you should normally set the tree control itself to be single-selection, but this depends on the particular task for which it will be used.

- For multiple selection trees, show the number of items currently selected in a static text label below the tree, for example, <span class="guilabel">Names selected: 3</span>. Such a label also makes it more obvious that multiple selection is possible.

- Consider providing <span class="guibutton">Select All</span> and <span class="guibutton">Deselect All</span> buttons beside multiple selection trees, if appropriate to the task.
{{< /list >}}

{{< autotoc node="controls-trees" >}}

## 6.15.1. Sortable Trees {#controls-trees-sortable}

As with lists, the user may find it useful to sort long or multi-column trees. See the guidelines in [Section 6.14.1 ― Sortable Lists](controls-lists.html#controls-lists-sortable) for more information.
