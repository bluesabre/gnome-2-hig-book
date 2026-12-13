---
title: "Mouse Interaction"
description: "How GNOME applications should use the mouse and other pointing devices: buttons, selecting objects, drag and drop, and panel applets."
url: "/input-mouse.html"
division: "sect1"
heading: "Mouse Interaction"
headingClass: "sect1 title"
anchor: "input-mouse"
---
{{< autotoc node="input-mouse" >}}

## 10.1.1. Buttons {#mouse-buttons}

{{< figure label="Figure 10-1" title=`A plethora of pointing devices: mouse, trackball, foot-operated mouse, joystick, trackpad, and a finger-mounted pointing device.` first=true >}}
![A plethora of pointing devices: mouse, trackball, foot-operated mouse, joystick, trackpad, and a finger-mounted pointing device.](images/input-pointing-devices.png)
{width="480"}
{{< /figure >}}

For most users, the mouse provides the main way of interacting with graphical user interfaces. The term "mouse" is used in this chapter to include other pointing devices that can be used to move the pointer around the screen, such as trackballs, trackpads, spaceballs, graphics tablets, or assistive technology devices that emulate a mouse.

For right-handed users, the left button on a conventional mouse is used for the majority of mouse actions. We therefore call it the <span class="mousebutton">left button</span> here, even though that may not physically be the case. For this reason, you may sometimes see this button referred to in code or documentation as "Button 1" or the "Selection Button".

Similarly for right-handed users, the right button on a conventional mouse is used for operations involving pop-up menus. We therefore call it the <span class="mousebutton">right button</span> in this chapter. You may sometimes see this button referred to in code or documentation as "Button 3" or the "Menu Button".

A conventional mouse with three buttons normally has its third button (or a scrollwheel that acts as a button when pushed) between the left and right buttons. We therefore call it the <span class="mousebutton">middle button</span>, but you may sometimes see this referred to in code or documentation as "Button 2" or the "Transfer Button".

{{< list kind="ul" title=`Guidelines` >}}
- Your application uses left button gestures for selecting, activating components, dragging, and the display of drop-down menus.

- Your application uses right button gestures to display and select actions from a popup menu.

- Your application uses the middle button to paste the current PRIMARY (usually the last-highlighted) selection at the pointer position, as follows:

  {{< table label="Table 10-1" title=`Effect of modifier keys on a <span class="mousebutton">middle button</span> transfer operation` >}}
| Modifier | Function |
|---|---|
| Unmodified | Copy selection |
| <span class="keycap">Ctrl</span> | Copy selection |
| <span class="keycap">Shift</span> | Move selection |
| <span class="keycombo"><span class="keycap">Shift</span>+<span class="keycap">Ctrl</span></span> | Create link, shortcut or alias to selection |
{tablestyle="border: solid 1px;" summary="Effect of modifier keys on a middle button transfer operation" colsep="0" thstyle="text-align: left;" tdstyle="text-align: left;"}
{{< /table >}}

  Do not over-ride this functionality in any part of your user interface where the transfer action is likely to be useful. If you do intend to use the middle button for a different purpose somewhere, only do so as a shortcut for experienced users, and only for operations that can also be performed without using the <span class="mousebutton">right button</span> or <span class="mousebutton">middle button</span>.

- If present on the mouse, the scrollwheel should scroll the window or control under the pointer, if it supports scrolling. Initiating scrolling in this way should not move keyboard focus to the window or control being scrolled.

- <span class="keycombo"><span class="keycap">Ctrl</span>+<span class="mousebutton">scrollwheel-up</span></span> should zoom into the window or control under the mouse pointer, and <span class="keycombo"><span class="keycap">Ctrl</span>+<span class="mousebutton">scrollwheel-down</span></span> should zoom out. Zooming in this way should not move keyboard focus to the window or control being zoomed.

- Do not depend on input from the middle or right mouse buttons. As well as being physically more difficult to click, some pointing devices and many assistive technology devices only support or emulate the left mouse button. Some assistive technologies may noteven emulate the mouse at all, but generate keyboard events instead.

- Ensure that every operation in your application that can be done with the mouse can also be done with the keyboard. The only exceptions to this are actions where fine motor control is an essential part of the task. For example, controlling movement in some types of action games, or freehand painting in an image-editing application.

- Do not warp the mouse pointer, or restrict mouse movement to part of the screen. This can interfere with assistive technologies, and is usually confusing even for users who do not rely on assistive technologies.

- Do not require the use of chording (pressing multiple mouse buttons simultaneously) for any operations.

- Do not require the use of multiple (triple- or quadruple-) clicking actions for any operations, unless you also provide an accessible alternative method of performing the same action.

- Allow all mouse operations to be cancelled before their completion. Pressing the Esc key should cancel any mouse operation in progress, such as dragging and dropping a file in a file manager, or drawing a shape in a drawing application.

- Do not assign any actions exclusively to the middle button of a three-button mouse, as not all mice have one.

- Do not hard-code mouse target sizes, or make them too small. Define any mouse targets to be at least as large as the arrow button in a GtkSpinBox in the current gtk theme. Bear in mind that a user with impaired dexterity or vision may be using a theme that results in considerably larger widgets than the default theme.

- Do not refer to particular mouse buttons in your interface unless absolutely necessary. Not everybody will be using a conventional mouse with left, middle and right buttons, so any text or diagrams that refer to those may be confusing.
{{< /list >}}

## 10.1.2. Selecting Objects {#selection}

{{< autotoc node="input-mouse#selection" >}}

### 10.1.2.1. Mouse and keyboard equivalents {#mouse-keyboard-equivalents}

For controls or windows that contain a number of objects that the user can select, either singly or multiply, ensure the following mechanisms are in place to allow selections to be made using either the mouse or the keyboard.

{{< table label="Table 10-2" title=`Standard mouse and keyboard selection mechanisms` >}}
<table class="table-pgwide" style="border: solid 1px;" summary="Standard mouse and keyboard selection mechanisms">
<thead><tr>
<th class="td-colsep" style="text-align: left;"></th>
<th class="td-colsep" style="text-align: left;">Mouse</th>
<th style="text-align: left;">Keyboard</th>
</tr></thead>
<tbody>
<tr>
<td class="td-colsep" style="text-align: left;">Select item, deselect all others</td>
<td class="td-colsep" style="text-align: left;">Click</td>
<td style="text-align: left;"><span class="keysym" dir="ltr">Space</span></td>
</tr>
<tr class="tr-shade">
<td class="td-colsep" style="text-align: left;">Add/remove item from selection</td>
<td class="td-colsep" style="text-align: left;">
<span class="keycap">Ctrl</span> click (toggles item's selected state)</td>
<td style="text-align: left;">
<span class="keycombo"><span class="keycap">Ctrl</span>+<span class="keysym" dir="ltr">Space</span></span> (toggles focused item's selected state)</td>
</tr>
<tr>
<td class="td-colsep" style="text-align: left;">Extend selection</td>
<td class="td-colsep" style="text-align: left;">
<span class="keycap">Shift</span> click</td>
<td style="text-align: left;">
<span class="keycombo"><span class="keycap">Shift</span>+<span class="keysym" dir="ltr">Space</span></span>, <span class="keycombo"><span class="keycap">Shift</span>+<span class="keycap">Home</span></span>, <span class="keycombo"><span class="keycap">Shift</span>+<span class="keycap">End</span></span>, <span class="keycombo"><span class="keycap">Shift</span>+<span class="keycap">PageUp</span></span>, or <span class="keycombo"><span class="keycap">Shift</span>+<span class="keycap">PageDown</span></span>
</td>
</tr>
<tr class="tr-shade">
<td class="td-colsep" style="text-align: left;">Move focus</td>
<td class="td-colsep" style="text-align: left;">Click appropriate item to select it</td>
<td style="text-align: left;">Cursor keys, <span class="keycap">Home</span>, <span class="keycap">End</span>, <span class="keycap">PageUp</span>, and <span class="keycap">PageDown</span> move focus and selection simultaneously.
		<p class="para block"><span class="keycombo"><span class="keycap">Ctrl</span>+<span class="keysym" dir="ltr">cursor keys</span></span>, <span class="keycombo"><span class="keycap">Ctrl</span>+<span class="keycap">Home</span></span>,<span class="keycombo"><span class="keycap">Ctrl</span>+<span class="keycap">End</span></span>, <span class="keycombo"><span class="keycap">Ctrl</span>+<span class="keycap">PageUp</span></span>, and <span class="keycombo"><span class="keycap">Ctrl</span>+<span class="keycap">PageDown</span></span> move focus without affecting current selection.</p>
</td>
</tr>
<tr>
<td class="td-colsep" style="text-align: left;">Select All</td>
<td class="td-colsep" style="text-align: left;">Click first item, then <span class="keycap">Shift</span> click last item</td>
<td style="text-align: left;"><span class="keycombo"><span class="keycap">Ctrl</span>+<span class="keycap">A</span></span></td>
</tr>
<tr class="tr-shade">
<td class="td-colsep" style="text-align: left;">Deselect All</td>
<td class="td-colsep" style="text-align: left;">Click container background</td>
<td style="text-align: left;"><span class="keycombo"><span class="keycap">Shift</span>+<span class="keycap">Ctrl</span>+<span class="keycap">A</span></span></td>
</tr>
<tr>
<td class="td-colsep" style="text-align: left;">Activate selection</td>
<td class="td-colsep" style="text-align: left;">Double-click to activate a single selection.  <span class="keycap">Shift</span> or <span class="keycap">Ctrl</span> double-clicking extends or adds item to selection first before activating the entire selection.</td>
<td style="text-align: left;">
<span class="keysym" dir="ltr">Return</span> activates entire selection.  If nothing is currently selected, selects currently-focused item first.</td>
</tr>
<tr class="tr-shade">
<td class="td-colsep" style="text-align: left;">Invert Selection</td>
<td class="td-colsep" style="text-align: left;">No mouse equivalent</td>
<td style="text-align: left;"><span class="keycombo"><span class="keycap">Ctrl</span>+<span class="keycap">I</span></span></td>
</tr>
</tbody>
</table>
{{< /table >}}

### 10.1.2.2. Bounding Box Selection {#bounding-box-selection}

For a container whose objects may be arranged in two dimensions, for example the icon view in a file manager, allow multiple selection by dragging a bounding box (sometimes called a "rubber band") around one or more objects. <span class="keycombo"><span class="keycap">Shift </span>+<span class="mousebutton">left button</span></span> <span class="action">drag</span> should add all the objects within the bounding box to the existing selection. <span class="keycombo"><span class="keycap">Ctrl </span>+<span class="mousebutton">left button</span></span> <span class="action">drag</span> should toggle the selected state of all the objects within the bounding box.

{{< list kind="ul" title=`Guidelines` >}}
- Allow a bounding box selection to begin only if the initial mouse button press is made:

  - Within the bounds of the container's background, and
  - outside the bounds of any another object in the same container that can be dragged.

  In a drawing application, for example, this means that a bounding box click and drag could start on a blank area of the canvas, or within a shape that had been locked down to prevent accidental editing, but not in an active shape which would itself be dragged instead.

- Select any objects that lie wholly or partly within the bounding box when the mouse button is released.

- Use dynamic highlighting during the drag to show which objects will be selected. Do not wait until the mouse button is released. This avoids any uncertainty about which objects will be selected by the bounding box.

- When a bounding box is being dragged out within a scrollable window, support automatic scrolling of that window when the box is dragged near the window's edges.
{{< /list >}}

{{< figure label="Figure 10-2" title=`Examples illustrating dynamic selection highlighting during bounding box selection. In the first example, the folder color and label highlighting changes to indicate selection. In the second, selection is indicated by the addition of resizing handles to selected objects.` >}}
![Bounding box selection of files, with selected folders highlighted](images/input-drag-select-files.png)
{width="509"}

![Bounding box selection of shapes, with resize handles on selected shapes](images/input-drag-select-graphics.png)
{width="598"}
{{< /figure >}}

## 10.1.3. Drag and Drop {#drag-drop}

Drag and drop is a direct manipulation technique, where you perform actions on selected objects by moving them around the screen with the mouse. You "drag" an object by clicking it, then holding the button while you move the pointer to the object's target location. The object is "dropped" at that location by releasing the mouse button.

{{< list kind="ul" title=`Guidelines` >}}
- Use drag and drop only where the user can reasonably guess what the effect might be. The most common uses are:

  - to move or copy objects from one place to another
  - to link one object to another
  - to perform an action on the objects by dropping them onto an icon representing that action, such as a trash can or printer icon.

- Provide visual feedback throughout a drag and drop operation. Highlight valid targets and change the mouse pointer as it passes over them. Use the "no drop" mouse pointer when passing over invalid drop targets. See also [Section 10.1.3.2 ― Mouse Pointers to Use for Drag and Drop](input-mouse.html#drag-drop-pointers).

- Augment the mouse pointer with a representation of the objects being dragged. Keep this representation small or make it translucent, so as not to obscure possible drop targets underneath it. See also [Section 10.1.3.2 ― Mouse Pointers to Use for Drag and Drop](input-mouse.html#drag-drop-pointers).

  {{< figure label="Figure 10-3" title=`Example of copy pointer augmented by an icon representing the file being copied` >}}
![Example of copy pointer augmented by an icon representing the file being copied](images/input-drag-cursor.png)
{width="101"}
{{< /figure >}}

- Only allow objects to be copied between applications, not moved. This avoids any confusion about which application's <span class="guimenuitem">Undo</span> function reverses the operation.

- Allow the user to cancel a drag and drop operation by all of these methods:

  - pressing <span class="keycap">Esc</span> before releasing the mouse button
  - dropping the object back on its original location
  - performing a <span class="action">query drag</span> and selecting <span class="guimenuitem">Cancel</span> on the pop-up menu (see [Section 10.1.3.1.2 ― Query Drag](input-mouse.html#drag-drop-query))
  - dropping the object on an invalid drop target.

- Allow the user to undo the effects a drag and drop operation by selecting <span class="menuchoice"><span class="guimenu">Edit</span> ▸ <span class="guimenuitem">Undo</span></span>.

- Allow multiple objects to be dragged by <span class="keycap">Shift</span> or <span class="keycap">Ctrl</span> selecting them, then dragging any one of the selected objects.

- Ensure that keyboard users can replicate all drag and drop actions using only menu items or keyboard shortcuts, such as <span class="guimenuitem">Copy</span> (<span class="keycombo"><span class="keycap">Ctrl</span>+<span class="keycap">C</span></span>) and <span class="guimenuitem">Paste</span> (<span class="keycombo"><span class="keycap">Ctrl</span>+<span class="keycap">V</span></span>).

- When an item is being dragged within or into a scrollable window, support automatic scrolling of that window when the mouse is moved near its edges.

- Pop up a menu when the user attemps to drop multiple objects on a target that only accepts single objects. On the menu, list all the objects being dragged, and a <span class="guimenuitem">Cancel</span> item.
{{< /list >}}

{{< autotoc node="input-mouse#drag-drop" >}}

### 10.1.3.1. Overriding drag and drop behavior {#drag-drop-override}

{{< autotoc node="input-mouse#drag-drop-override" >}}

#### 10.1.3.1.1. Keyboard Modifiers {#drag-drop-modifiers}

Allow the user to force the behavior of a drag and drop operation by holding the <span class="keycap">Ctrl</span>, <span class="keycap">Shift</span> or both keys throughout. If the user changes modifier keys after they have started the drag, change the mouse pointer immediately and perform the new action when the mouse button is released.

{{< table label="Table 10-3" title=`Effect of modifier keys during a drag and drop operation` >}}
| Modifier | Function |
|---|---|
| <span class="keycap">Ctrl</span> | Copy |
| <span class="keycap">Shift</span> | Move |
| <span class="keycombo"><span class="keycap">Shift</span>+<span class="keycap">Ctrl</span></span> | Create link, shortcut or alias |
{tablestyle="border: solid 1px;" summary="Effect of modifier keys during a drag and drop operation" colsep="0" thstyle="text-align: left;" tdstyle="text-align: left;"}
{{< /table >}}

#### 10.1.3.1.2. Query Drag {#drag-drop-query}

Allow the user to drag objects with the <span class="mousebutton">middle button </span>, or with <span class="keycap">Alt</span><span class="mousebutton"> left button</span>. Pop up a menu when the mouse button is released, offering the choice of <span class="guimenuitem">Copy</span>, <span class="guimenuitem">Move</span> and <span class="guimenuitem">Link</span> (or whichever subset of those actions is available), and <span class="guimenuitem">Cancel</span>. Dragging in this way is known as <span class="action">query drag</span> because it prompts the user before changing anything.

### 10.1.3.2. Mouse Pointers to Use for Drag and Drop {#drag-drop-pointers}

Use the default GTK drag and drop pointers for the standard transfer operations listed below. This consistency helps ensure the user will know exactly what to expect when they release the mouse button. If you have to design a pointer for a non-standard transfer action not listed here, follow the style of the standard pointers.

{{< table label="Table 10-4" title=`Mouse Pointers for Drag and Drop` >}}
<table style="border: solid 1px;" summary="Mouse Pointers for Drag and Drop">
<thead><tr>
<th class="td-colsep" style="text-align: left;">Pointer Shape</th>
<th style="text-align: left;">Meaning</th>
</tr></thead>
<tbody>
<tr>
<td class="td-colsep" style="text-align: left;">
<div class="mediaobject"><img src="images/input-drag-cursor-move.png" alt="Move pointer" width="31"/></div>
</td>
<td style="text-align: left;">Move selection. The dragged selection will be moved to the drop location, removing it from its previous location.</td>
</tr>
<tr class="tr-shade">
<td class="td-colsep" style="text-align: left;">
<div class="mediaobject"><img src="images/input-drag-cursor-copy.png" alt="Copy pointer" width="33"/></div>
</td>
<td style="text-align: left;">Copy selection.  The dragged selection will be copied to the drop location, leaving the original intact.</td>
</tr>
<tr>
<td class="td-colsep" style="text-align: left;">
<div class="mediaobject"><img src="images/input-drag-cursor-link.png" alt="Link pointer" width="37"/></div>
</td>
<td style="text-align: left;">Link selection.  A link to the selection will be inserted at the drop location.  How the link appears will be application-dependent, it may be a hyperlink, an icon, or a duplicate of the orignal selection, for example.</td>
</tr>
<tr class="tr-shade">
<td class="td-colsep" style="text-align: left;">
<div class="mediaobject"><img src="images/input-drag-cursor-query.png" alt="Ask pointer" width="28"/></div>
</td>
<td style="text-align: left;">Middle button or Alt-left button drag.  A pop-up menu will be posted at the drop location to ask whether the user wants to Move, Copy, or Link the selection, or Cancel the operation.</td>
</tr>
<tr>
<td class="td-colsep" style="text-align: left;">
<div class="mediaobject"><img src="images/input-drag-cursor-nodrop.png" alt="Can&#x27;t drop pointer" width="28"/></div>
</td>
<td style="text-align: left;">Can't drop here.  Show this pointer while the mouse is over an area where the selection cannot be dropped.</td>
</tr>
</tbody>
</table>
{{< /table >}}

## 10.1.4. Mouse Interaction with Panel Applications (Applets) {#mouse-interaction-applets}

All objects on the desktop must behave consistently. Despite their specialized nature, applets are no exception.

{{< list kind="ul" title=`Guidelines` >}}
- The unmodified left mouse button must be sufficient to operate all your applet's controls. Applets are meant to be simple enough that modified clicking, or clicking with other mouse buttons (except to pop up the applet's menu) is never required.

- Clicking the right button *anywhere* within the applet's enclosing window must display either the popup menu for the whole applet, or the popup menu for the control under the mouse pointer. Do not have "dead areas" in your applet that do not respond to a right click.

- Do not use the middle button for anything except dragging the applet to a new location. Middle-clicking and dragging anywhere within the applet window must move the applet, do not require a drag bar or similar device.

  <span class="keycombo"><span class="keycap">Ctrl</span>+<span class="mousebutton">left button</span></span> <span class="action">drag</span> should copy the applet, if moving to another panel; unmodified drag or <span class="keycombo"><span class="keycap">Shift</span>+<span class="mousebutton">left button</span></span> <span class="action">drag</span> should move the applet, if moving to another panel. If moving within same panel, <span class="keycap">Ctrl</span>=switched movement, <span class="keycap">Shift</span>=push movement, <span class="keycap">Alt</span>=free movement.
{{< /list >}}
