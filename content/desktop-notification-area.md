---
title: "Using the Status Notification Area"
description: "When and how to use the panel's status notification area: icon appearance, animation and interaction, and when to use an applet instead."
url: "/desktop-notification-area.html"
division: "sect1"
heading: "Using the Status Notification Area"
headingClass: "sect1 title"
anchor: "desktop-notification-area"
---
Using the status notification area applications can notify the user of non-critical events (for example, arrival of new email, or a chat 'buddy' having logged on), and expose the status of active system processes (for example, a printing document, or a laptop's battery charging).

Following the guidelines in this section will help to clarify the difference in the user's mind between information presented in the notification area, and controls and information presented on other parts of the panel.

{{< admonition type="warning" >}}
The utility of the notification area decreases rapidly when more than about four icons are always present. For this reason, icons that appear only temporarily in response to events are preferable.
{{< /admonition >}}

{{< autotoc node="desktop-notification-area" >}}

## 2.4.1. Notification Area or Panel Applet? {#desktop-notification-or-applet}

You should probably write an applet instead of using the notification area if:

- clicking your notification area icon does anything other than opening a window directly associated with the icon (e.g. a mail folder window for a new mail icon, or a print queue window for printer notification icon), or
- there are icon-specific options on its context menu for doing anything other than that
- your application would ever need to display more than one notification icon at the same time

## 2.4.2. Icon Appearance {#icon-appearance}

{{< list kind="ul" title=`Guidelines` >}}
- Use table perspective for icons representing physical devices, with the light source above and to the left of the represented object. For example, a printer icon during printing. See [Section 9.1.1 ― Perspective](icons-style.html#icon_style_perspective) for more about table perspective.
- Use shelf perspective, with overhead lighting, for all other icons. For example, an envelope shown when new mail arrives. See [Section 9.1.1 ― Perspective](icons-style.html#icon_style_perspective) for more about shelf perspective.
- For monitors or progress bars that change over time, such as a battery charge monitor, clearly delimit the border of the area.
{{< /list >}}

{{< list kind="ul" title=`Guidelines` >}}
- Only core GNOME programs may perpetually display an icon in the status area.
- Non-core programs for which a perpetual icon may be useful must default to not perpetually showing the icon. Users may select to enable a perpetual icon for the application as a preference.
{{< /list >}}

## 2.4.3. Animation {#notification-area-animation}

{{< list kind="ul" title=`Guidelines` >}}
- Icons should not usually appear animated. They may change to indicate a change of state, but should not do so when that change is occurs regularly rapidly. A battery status indicator would usually change slowly, therefore an icon is appropriate. By contrast, a load meter would always be changing, therefore it should use a flat image.
- Any icon may blink to indicate an error in deference to showing an alert. For example, a printing-in-progress icon may blink when there is a paper jam, but not when the printer is on fire - that should show an alert.
- Do not rely on blinking or animation as a means of alerting the user to any particular event.
{{< /list >}}

## 2.4.4. Interaction {#notification-icon-interaction}

Icons should respond to the these user actions. (Keypresses apply only when the icon has focus, of course)

{{< list kind="ul" title=`Guidelines` >}}
- Double-click or <span class="keysym">Space</span> key should perform the icon's default action. Normally this should open a window with relevant data, for example:

  - the printer queue for a printing-in-progress icon.
  - the inbox for an incoming email iconi
  - the message for an incoming message

- Right-click or <span class="keycombo"><span class="keycap">Shift</span>+<span class="keycap">F10</span></span> should present a menu for the icon containing at least the icon's default action.

- If the icon's properties may be altered, it should have a menu item <span class="guimenuitem">Properties</span> in its menu, nd show its property panel in response to Alt+Enter.

- Icons should obey normal tooltip conventions.
{{< /list >}}
