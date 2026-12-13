---
title: "Types of Menu"
description: "Guidelines for drop-down menus, submenus and popup menus in GNOME applications."
url: "/menus-types.html"
division: "sect1"
heading: "Types of Menu"
headingClass: "sect1 title"
anchor: "menus-types"
---
{{< autotoc node="menus-types" >}}

## 4.2.1. Drop-down Menus {#menu-type-drop-down}

{{< figure id="drop-down-menu" label="Figure 4-2" title=`A typical drop-down menu` first=true >}}
![A typical drop-down menu](images/menus-dropdown.png)
{width="166"}
{{< /figure >}}

A drop-down menu appears when the user clicks on its title in a menubar, or focuses the title and presses <span class="keycap">Return</span>.

{{< list kind="ul" title=`Guidelines` >}}
- Only place items on a menu that relate to that menu's title.
- Organize menu items in the standard order— see [Section 4.4 ― Standard Menus](menus-standard.html). For application-specific items where there is no standard order, arrange in numerical or other logical order (for example, <span class="guimenuitem">50%</span>, <span class="guimenuitem">100%</span>, <span class="guimenuitem">200%</span>), task order (for example, <span class="guimenuitem">Compile</span> followed by <span class="guimenuitem">Debug</span>) or by expected frequency of use.
- Limit top-level menus to a maximum of about 15 items. If you have any more items than this, consider moving a functionally-related subset of the items into a submenu or a new top-level menu.
- Do not add or remove individual menu items while the application is running, make them insensitive instead. Entire menus may be added or removed from the menubar at runtime, however, for example in component-based applications.
- Immediately update menu items that are edited directly or indirectly by the user, such as those on the <span class="guisubmenu">Open Recent</span> submenu and the <span class="guimenu">Bookmarks</span> menu.
{{< /list >}}

## 4.2.2. Submenus {#menu-type-submenu}

{{< figure id="submenu" label="Figure 4-3" title=`A drop-down menu with a submenu` first=true >}}
![A drop-down menu with a submenu](images/menus-submenu.png)
{width="352"}
{{< /figure >}}

A submenu appears when the user clicks its title, which is indicated by a small arrow symbol beside its label. You can save space on long menus by grouping related commands onto a single submenu.

{{< list kind="ul" title=`Guidelines` >}}
- Use submenus sparingly, as they are physically difficult to navigate and make it harder to find and reach the items they contain.
- Do not create submenus with fewer than three items, unless the items are added dynamically (for example the <span class="menuchoice"><span class="guimenu">File</span> ▸ <span class="guimenuitem">New Tab</span></span> submenu in <span class="application">gnome-terminal</span>).
- Do not nest submenus within submenus. More than two levels of hierarchy are difficult to memorize and navigate.
{{< /list >}}

## 4.2.3. Popup Menus {#menu-type-popup}

{{< figure id="popup-menu" label="Figure 4-4" title=`A popup menu for a mail folder` first=true >}}
![A popup menu for a mail folder](images/menus-popup.png)
{width="251"}
{{< /figure >}}

Popup menus provide shortcuts to those menu items that are applicable only to the currently selected object. As such, they are sometimes known as "context menus" or "shortcut menus". A popup menu is shown when the user right-clicks on an object, or selects the object and presses <span class="keycombo"><span class="keycap">Shift</span>+<span class="keycap">F10</span></span>.

Be aware that popup menus are used primarily by intermediate and advanced users. Even some users who have used graphical desktops for many years do not know about popup menus until somebody shows them.

{{< list kind="ul" title=`Guidelines` >}}
- Provide a popup menu for every object, selectable part, and text input target such as entry fields.

- Provide an access key for each item. However, to enhance their spatial efficiency and readability, do not show keyboard shortcuts in popup menus.

- Since the user may not be aware of their presence, do not provide functions that are only accessible from popup menus unless you are confident that your target users will know how to use popup menus.

- Order items on a popup menu as follows:

  - the double-click action for object, when it exists
  - other commands and settings in expected frequency-of-use order
  - transfer commands such as <span class="command">Cut</span>, <span class="command">Copy</span>, and <span class="command">Paste</span>
  - <span class="guimenuitem">Input Methods</span>, where applicable. <span class="guimenuitem">Input Methods</span> is provided by GTK+ for supporting alternatives to the keyboard for input (such as used for Japanese, Chinese, and some accessibility technologies).

- Popup menus need to be as simple as possible to maximize their efficiency. Do not place more than about ten items on a popup menu, and do avoid submenus.
{{< /list >}}
