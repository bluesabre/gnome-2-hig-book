---
title: "Controlling Display and Appearance"
description: "Let users show or hide each toolbar and choose icons, text or both, and add a View menu to control them."
url: "/toolbars-controlling-display.html"
division: "sect1"
heading: "Controlling Display and Appearance"
headingClass: "sect1 title"
anchor: "toolbars-controlling-display"
---
For each toolbar in your application, the user should be able to choose whether or not to show that toolbar, and whether to show its contents as icons only, text only or both.

{{< list kind="ul" title=`Guidelines` >}}
- Allow the user to override the control center toolbar defaults for your particular application in the application's <span class="guilabel">Preferences</span> dialog. In particular, ensure that the user can:

  - separately choose to show each toolbar in your application as icons only, text only, or both
  - return the icon/text/both status for all toolbars in your applicaton to the system default
  - choose to show text labels either to the side of some or below all toolbar icons, and to return this setting to the system default
  - return the layout and ordering of all toolbars in your application to the application default

- If your application has a single toolbar, allow the user to turn it on or off with a <span class="menuchoice"><span class="guimenu">View</span> ▸ <span class="guimenuitem">Toolbar</span></span> check box menu item.

- If your application has two or three toolbars, allow the user to turn them on or off individually by placing a menu item for each one on the application's <span class="guimenu">View</span> menu. For example, <span class="guimenuitem">Main Toolbar</span>, <span class="guimenuitem">Drawing Toolbar</span>, <span class="guimenuitem">Formatting Toolbar</span>. Place the items together in a single group on the menu, with <span class="guimenuitem">Main Toolbar</span> first (if your application has one), followed by the others in alphabetical order.

- If your application has more than three toolbars, allow the user to turn them on or off individually by placing a menu item for each one in a <span class="guisubmenu">Toolbars</span> sub-menu on the application's <span class="guimenu">View</span> menu. Place the <span class="guimenuitem">Main Toolbar</span> item first (if your application has one), followed by the others in alphabetical order.

  {{< figure id="view-toolbar" label="Figure 5-2" title=`Example View menu fragments for applications with one toolbar (left), two or three toolbars (middle), or four or more toolbars (right)` >}}
![Example View menu fragments for applications with one toolbar (left), two or three toolbars (middle), or four or more toolbars (right)](images/toolbars-configure-menu.png)
{width="488"}
{{< /figure >}}
{{< /list >}}
