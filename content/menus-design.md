---
title: "Designing a Menu"
description: "How to design a menu: grouping items with separators, and command, mutable command, check box and radio button items."
url: "/menus-design.html"
division: "sect1"
heading: "Designing a Menu"
headingClass: "sect1 title"
anchor: "menus-design"
---
{{< autotoc node="menus-design" >}}

## 4.3.1. Grouping Menu Items {#menu-grouping}

{{< figure id="menu-separators" label="Figure 4-5" title=`Items grouped on a menu with separators` first=true >}}
![Items grouped on a menu with separators](images/menus-dropdown.png)
{width="166"}
{{< /figure >}}

Menu separators are the horizontal dividing lines that visually separate groups of related items on a drop-down menu, submenu, or popup menu. For example, the separators in [Figure 4-5](menus-design.html#menu-separators) divide the menu into five functionally-related groups. Good use of separators helps to "chunk" the information on a menu and make it easier to scan and memorize.

{{< list kind="ul" title=`Guidelines` >}}
- The best size for a group is around 2-5 items. Single-item groups are best placed at the top or bottom of a menu, otherwise try to group them with other single items of the same type on the same menu.
- Order items within a group logically, numerically, in task order or by expected frequency of use, as appropriate.
- Only place one type of menu item in each group— [command](menus-design.html#menu-item-type-command), [mutable](menus-design.html#menu-item-type-mutable), [check box](menus-design.html#menu-item-type-check) or [radio button](menus-design.html#menu-item-type-radio). For example, do not place commands (such as <span class="menuchoice"><span class="guimenu">View</span> ▸ <span class="guimenuitem">Reload</span></span>) and settings (such as. <span class="menuchoice"><span class="guimenu">View</span> ▸ <span class="guimenuitem">Toolbar</span></span>) in the same group.
{{< /list >}}

## 4.3.2. Types of menu item {#menu-item-types}

{{< autotoc node="menus-design#menu-item-types" >}}

### 4.3.2.1. Command Items {#menu-item-type-command}

{{< figure id="command-items-figure" label="Figure 4-6" title=`A group of command items on a menu` first=true >}}
![A group of command items on a menu](images/menus-command-group.png)
{width="253"}
{{< /figure >}}

Command items are menu items that initiate a command or perform an action, such as <span class="guimenuitem">Save</span>, <span class="guimenuitem">Print</span> or <span class="guimenuitem">Quit</span>. They may act on the currently active document in a document based application, or on the application itself.

{{< list kind="ul" title=`Guidelines` >}}
- Provide a keyboard shortcut for standard or frequently used command items. See [Section 10.2.3 ― Choosing Shortcut Keys](input-keyboard.html#shortcuts) for more information on choosing shortcut keys.
- Do not remove command items from the menu when they are unavailable, make them insensitive instead. This allows the user to infer what functionality the application provides even if it is not currently available, and keeping the menu structure static makes it easier to memorize.
- Label the menu item with a trailing ellipsis ("...") only if the command requires further input from the user before it can be performed. Do not add an ellipsis to items that only present a confirmation dialog (such as <span class="guimenuitem">Delete</span>), or that do not *require* further input (such as <span class="guimenuitem">Properties</span>, <span class="guimenuitem">Preferences</span> or <span class="guimenuitem">About</span>).
{{< /list >}}

### 4.3.2.2. Mutable Command Items {#menu-item-type-mutable}

A mutable command item changes its label when selected. For example, <span class="menuchoice"><span class="guimenu">View</span> ▸ <span class="guimenuitem">Reload</span></span> in a browser may change to <span class="guimenuitem">Stop</span> to allow the user to interrupt the operation if it is taking a long time.

Note that mutable menu items can be problematic because the user never sees the menu item changing, so it is not obvious that a different function has become available.

{{< list kind="ul" title=`Guidelines` >}}
- If your mutable menu items are [command items](menus-design.html#menu-item-type-command), and you have sufficient space on your menu, consider providing two adjacent menu items for the commands instead. Then make the items sensitive or insensitive as the situation demands. This also makes it easier for the user to tell when different shortcuts are available for each of the commands, for example <span class="keycombo"><span class="keycap">Ctrl</span>+<span class="keycap">R</span></span> for <span class="guimenuitem">Reload</span>, and <span class="keycap">Esc</span> for <span class="guimenuitem">Stop</span>.
- Do not use mutable menu items to toggle a two-state setting (for example, <span class="guimenuitem">Show Toolbar</span> and <span class="guimenuitem">Hide Toolbar</span>). Present such items as a single [check box item](menus-design.html#menu-item-type-check) instead.
{{< /list >}}

### 4.3.2.3. Checkbox Items {#menu-item-type-check}

{{< figure id="checkbox-items-figure" label="Figure 4-7" title=`A group of check box items on a menu` first=true >}}
![A group of check box items on a menu](images/menus-checkbox-group.png)
{width="231"}
{{< /figure >}}

A check box menu item shows the current state of a two-state setting, and allows the user to toggle it by selecting the menu item.

{{< list kind="ul" title=`Guidelines` >}}
- Use a check box menu item only when it is obvious from the label what the set and unset states mean. This usually means that the two states are logical or natural opposites, such as "on" and "off". If this is not the case, use two [radio button items](menus-design.html#menu-item-type-radio) instead.
- Never change the label of a check box menu item in response to the user selecting the item.
{{< /list >}}

### 4.3.2.4. Radio Button Items {#menu-item-type-radio}

{{< figure id="radiobutton-items-figure" label="Figure 4-8" title=`A group of radiobutton items on a menu` first=true >}}
![A group of radiobutton items on a menu](images/menus-radiobutton-group.png)
{width="167"}
{{< /figure >}}

Radio button menu items show which of two or more mutually-exclusive settings are currently selected, and allow the user to choose a different setting by selecting its menu item.

- If you need to offer a choice of two mutually-exclusive settings to the user, use a group of two radio button items instead of a single check box menu item if the settings are not clearly opposites. For example, represent <span class="guimenuitem">View as Icons</span> and <span class="guimenu">View as List</span> as two radio button items.
- Never change the label of a radio button menu item in response to the user selecting or deselecting the item.
