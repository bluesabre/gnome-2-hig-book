---
title: "The Menubar"
description: "The menubar of a primary window: always visible, keyboard-accessible, and offering every command in your application."
url: "/menus-menubar.html"
division: "sect1"
heading: "The Menubar"
headingClass: "sect1 title"
anchor: "menus-menubar"
---
{{< figure id="example-menu-bar" label="Figure 4-1" title=`A typical menubar` first=true >}}
![A typical menubar](images/menus-application.png)
{width="454"}
{{< /figure >}}

The menubar provides a number of drop-down menus. Only the menu titles are displayed, until the user clicks on one of them.

The menubar is normally visible at all times and is always accessible from the keyboard, so make all the commands available in your application available on the menubar.

{{< admonition type="note" title=`Full screen mode` >}}
When your application is running in full screen mode, hide the menubar by default. However, make its menus and items accessible from the keyboard as usual. Pressing <span class="keycap">ESC</span> should cause the application to leave full screen mode. A <span class="guibutton">Leave Fullscreen</span> button should be placed in the upper right hand corner of the window. The button should disappear after the mouse is unused for 5 seconds, and should appear again when the moused is moved. Alternately, in applications where the mouse is used frequently in full screen mode, all but a two pixel row of the button may be slid off the top of the screen. The button should slide back on the screen when the mouse moves near it.
{{< /admonition >}}

{{< list kind="ul" title=`Guidelines` >}}
- Provide a menubar in each primary application window, containing at least a <span class="guimenu">File</span> and a <span class="guimenu">Help</span> menu.
- Organize menu titles in the standard order— see [Section 4.4 ― Standard Menus](menus-standard.html)
- Do not disable menu titles. Allow the user to explore the menu, even though there might be no available items on it at that time.
- Menu titles on a menubar are single words with their first letter capitalized. Do not use spaces in menu titles, as this makes them easily-mistaken for two separate menu titles. Do not use compound words (such as <span class="guimenu">WindowOptions</span>) or hyphens (such as <span class="guimenu">Window-Options</span>) to circumvent this guideline.
- Do not provide a mechanism for hiding the menubar, as this may be activated accidentally. Some users will not be able to figure out how to get the menu bar back in this case.
{{< /list >}}
