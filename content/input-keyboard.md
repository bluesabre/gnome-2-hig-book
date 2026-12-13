---
title: "Keyboard Interaction"
description: "Keyboard interaction in GNOME: navigation, choosing access and shortcut keys, and the standard application and window manager shortcuts."
url: "/input-keyboard.html"
division: "sect1"
heading: "Keyboard Interaction"
headingClass: "sect1 title"
anchor: "input-keyboard"
---
{{< autotoc node="input-keyboard" >}}

## 10.2.1. Keyboard Navigation {#keyboard-navigation}

A well-designed keyboard user interface plays a key role when you are designing applications. Many power-users prefer to perform most operations with the keyboard rather than the mouse. Visually-impaired users can navigate software more effectively using the keyboard, because using the mouse depends on visual feedback of the mouse pointer location. And mobility impairments can prevent a user from successfully navigating using the mouse, because of the fine motor control skills required.

Make all mouse actions available from the keyboard, and include keyboard access to all toolbars, menus, links and buttons. Every function your application provides must be available using the keyboard alone. Hiding your mouse while you test your application is a great way to test this\!

{{< figure label="Figure 10-4" title=`Dialog and menu, with some of their access and shortcut keys indicated` >}}
![Dialog and menu, with some of their access and shortcut keys indicated](images/input-accesskeys-shortcuts.png)
{width="497"}
{{< /figure >}}

Most functionality is easy to make available from the keyboard, by using access keys and shortcut keys, and the toolkit's built-in keyboard navigation features. All controls with labels should have access keys, and frequently-used menu items should be assigned shortcut keys. However, operations that rely on drag-and-drop, for example, may require more thought to make them keyboard accessible.

{{< list kind="ul" title=`Guidelines` >}}
- Provide efficient keyboard access to all application features. In particular, ensure every control on menus and in dialogs are directly focusable using access keys or shortcut keys.
- Use a logical keyboard navigation order. When navigating around a window with the Tab key, keyboard focus should move between controls in a predictable order. In Western locales, this is normally left to right and top to bottom.
- Ensure correct tab order for controls whose enabled state is dependent on check box, radio button or toggle button state. When such a button is selected, all its dependent controls should be enabled, and all the dependent controls of any other button in the group should be disabled. When the user selects a check box, radio button or toggle button that has dependent controls, do not automatically give focus to the first dependent control, but instead leave the focus on the button.
- Do not over-ride existing system-level accessibility features. For example, the MouseKeys feature in the GNOME <span class="guilabel">Keyboard Accessibility</span> preferences dialog allows mouse movement and button clicks to be simulated using the keypad. Therefore you cannot add features to your application that can only be accessed by pressing keys on the keypad, as users relying on the MouseKeys feature will not be able to use them.
- Ensure that any text that can be selected with the mouse can also be selected with the keyboard. This is a convenience for all users, but especially for those for whom fine control of the mouse is difficult.
- Ensure that objects that can be resized or moved by drag and drop can also be resized or moved with the keyboard. For example, icons and windows on the desktop. Where precision sizing and placement is potentially important, e.g. shapes in a diagram, also consider providing a dialog into which you can type co-ordinates, or a means of snapping objects to a user-definable grid.
- Do not use general navigation functions to trigger operations. For example, do not use basic <span class="keycap">Tab</span> keyboard navigation in a dialog to activate any actions associated with a control.
- Show keyboard-invoked menus, windows and tooltips near the object they relate to, but without hiding or obscuring the object to which the menu or tooltip refers,. In GNOME, popup menus are activated with <span class="keycombo"><span class="keycap">Shift</span>+<span class="keycap">F10</span></span>, and tooltips with <span class="keycombo"><span class="keycap">Ctrl</span>+<span class="keycap">F1</span></span>.
- Provide more than one method to perform keyboard tasks where possible. Users may find some keys and key combinations easier to use than others.
- Do not assign awkward reaches to frequently performed keyboard operations. Some people may only be able to use one hand on the keyboard, so shortcuts that can be easily used with one hand are preferable for common operations. In any case, having to frequently perform long or difficult reaches on the keyboard can increase muscle strain for all users, increasing the risk of pain or injury.
- Do not require repetitive use of simultaneous keypresses. Some users are only able to press and hold one key at a time. Assistive technologies such as the GNOME <span class="guilabel">Keyboard Accessibility</span> preferences dialog do allow users to press the keys sequentially rather than simultaneously, but this of course means the operation will take longer for them.
{{< /list >}}

## 10.2.2. Choosing Access Keys {#choosing-access-keys}

Give all labelled components an access key (underlined letter), with the exception of toolbar controls which would use up too many access key combinations.

Choose access keys to be as easy to remember as possible. Normally, this means using the first letter of the label. However, in complex windows, the choice can become more difficult. Here are some simple rules:

1. Assign access keys to the most frequently-used controls first. If it's not clear which controls will be the most frequently used, assign access keys from left to right, top to bottom (for Western locales).
2. Use the first letter of the label, or of one of its other words if it has more than one. If another letter provides a better association (e.g. "x" in <span class="guilabel">Extra Large</span>) however, consider using that letter instead.
3. If the first letter is not available, choose an easy to remember consonant from the label, for example, "p" in <span class="guilabel">Replace</span>.
4. If no such consonants are available, choose any available vowel from the label.

If duplication of access keys in a window is unavoidable, you should still refrain from duplicating the access keys for any of these buttons that appear in the same window: <span class="guibutton">OK</span>, <span class="guibutton">Cancel</span>, <span class="guibutton">Close</span>, <span class="guibutton">Apply</span> or <span class="guibutton">Help</span>.

Also, it is better not to assign access keys to "thin" letters (such as lowercase i or l), or letters with descenders (such as lowercase g or y) unless it is unavoidable. The underline does not show up very well on those characters in some fonts.

Applications using a non-Roman writing system in conjunction with a standard keyboard can have control labels prefixed with Roman characters as access keys.

## 10.2.3. Choosing Shortcut Keys {#shortcuts}

The tables in [Section 10.2.4 ― Standard Application Shortcut Keys](input-keyboard.html#standard-shortcuts) summarize the standard shortcut keys to use when your application supports those functions. Your application will not necessarily support all of these functions, see [Section 4.4 ― Standard Menus](menus-standard.html) for more information. However, use the recommended shortcut keys for those functions you do support.

You will probably want to add your own shortcut keys for functions specific to your application. If so, as well as following the guidelines below, look at any other existing similar applications to see which shortcut keys they have defined. Your users may already be using those or similar applications, so being consistent where it is possible and sensible to do so will provide a better user experience for them when they begin to use yours.

{{< list kind="ul" title=`Guidelines` >}}
- Use <span class="keycombo"><span class="keycap">Ctrl</span>+<span class="keysym">letter</span></span> in preference to other combinations when choosing new shortcut keys.

- <span class="keycap">Insert</span>, <span class="keycap">Delete</span>, <span class="keycap">Home</span>, <span class="keycap">End</span>, <span class="keycap">Page Up</span> and <span class="keycap">Page Down</span> are acceptable shortcut keys for functions that are closely related to those keys' normal system-defined uses. Do not assign them to unrelated functions just because you've run out of other shortcut key combinations, however.

- Only assign shortcut keys to the most commonly-used actions in your application. Do not try to assign a shortcut key to everything.

- Choose new shortcut keys to be as mnemonic as possible, as these will be easier to learn and remember. For example, <span class="keycombo"><span class="keycap">Ctrl</span>+<span class="keycap">E</span></span> would be a good shortcut for a menu item called <span class="guimenuitem">Edit Page</span>.

- Use <span class="keycombo"><span class="keycap">Shift</span>+<span class="keycap">Ctrl</span>+<span class="keycap">letter</span></span> for functions that reverse or extend another function. For example, <span class="keycombo"><span class="keycap">Ctrl</span>+<span class="keycap">Z</span></span> and <span class="keycombo"><span class="keycap">Shift</span>+<span class="keycap">Ctrl</span>+<span class="keycap">Z</span></span> for <span class="guimenuitem">Undo</span> and <span class="guimenuitem">Redo</span>.

  {{< admonition type="note" title=`Unicode entry shortcuts` >}}
Note that you cannot use <span class="keycombo"><span class="keycap">Shift</span>+<span class="keycap">Ctrl</span>+<span class="keycap">A-thru-F</span></span> or <span class="keycombo"><span class="keycap">Shift</span>+<span class="keycap">Ctrl</span>+<span class="keycap">0-thru-9</span></span> for your own purposes, as these combinations are used to enter unicode characters in text fields.
{{< /admonition >}}

- Do not use <span class="keycombo"><span class="keycap">Ctrl</span>+<span class="keycap">number</span></span> or numbered function keys as shortcut keys, unless the number has some obvious relevance to the action. For example, <span class="keycombo"><span class="keycap">Ctrl</span>+<span class="keycap">2</span></span> and <span class="keycombo"><span class="keycap">Ctrl</span>+<span class="keycap">3</span></span> may be acceptable shortcut keys for <span class="menuchoice"><span class="guimenu">View</span> ▸ <span class="guimenuitem">2D View</span></span> and <span class="menuchoice"><span class="guimenu">View</span> ▸ <span class="guimenuitem">3D View</span></span> in a 3D modelling application.

- Do not use <span class="keycombo"><span class="keycap">Alt</span>+<span class="keycap">key</span></span> combinations for shortcut keys, as these may conflict with window manager or menu access keys.

- Do not use symbols that require <span class="keycap">Shift</span> or other modifiers as part of a shortcut, for example <span class="keycombo"><span class="keycap">Ctrl</span>+<span class="keycap">%</span></span>. Remember that symbols that can be accessed without a modifier key on your keyboard may be more difficult to access on different international keyboards.

- Do not assign shortcut keys to menu items that change over time, for example a list of open windows on the <span class="guimenu">Window</span> menu, or a recently-used file list on the <span class="guimenu">File</span> menu. Do assign access keys to these items, however.

- Do not use any of the standard shortcut keys listed in [Section 10.2.4 ― Standard Application Shortcut Keys](input-keyboard.html#standard-shortcuts) for your own purposes, even if your application doesn't support those functions. This helps reinforce consistency between all GNOME applications.
{{< /list >}}

## 10.2.4. Standard Application Shortcut Keys {#standard-shortcuts}

If your application uses any of the standard functions listed in the following tables, use the recommended standard keyboard shortcut for that function.

{{< table label="Table 10-5" title=`Standard GNOME application shortcut keys and access keys - File menu` >}}
| Function | Shortcut | Description |
|---|---|---|
| <span class="guimenuitem"><span class="accel">N</span>ew</span> | <span class="keycombo"><span class="keycap">Ctrl</span>+<span class="keycap">N</span></span> | Create a new document |
| <span class="guimenuitem"><span class="accel">O</span>pen</span> | <span class="keycombo"><span class="keycap">Ctrl</span>+<span class="keycap">O</span></span> | Open a document |
| <span class="guimenuitem"><span class="accel">S</span>ave</span> | <span class="keycombo"><span class="keycap">Ctrl</span>+<span class="keycap">S</span></span> | Save the current document |
| <span class="guimenuitem"><span class="accel">P</span>rint</span> | <span class="keycombo"><span class="keycap">Ctrl</span>+<span class="keycap">P</span></span> | Print the current document |
| <span class="guimenuitem"><span class="accel">C</span>lose</span> | <span class="keycombo"><span class="keycap">Ctrl</span>+<span class="keycap">W</span></span> | Close the current document |
| <span class="guimenuitem"><span class="accel">Q</span>uit</span> | <span class="keycombo"><span class="keycap">Ctrl</span>+<span class="keycap">Q</span></span> | Quit the application |
{tablestyle="border: solid 1px;" summary="Standard GNOME application shortcut keys and access keys - File menu" class="table-pgwide" colsep="0,1" thstyle="text-align: left;" tdstyle="text-align: left;"}
{{< /table >}}

{{< table label="Table 10-6" title=`Standard GNOME application shortcut keys and access keys - Edit menu` >}}
| Function | Shortcut | Description |
|---|---|---|
| <span class="guimenuitem"><span class="accel">U</span>ndo</span> | <span class="keycombo"><span class="keycap">Ctrl</span>+<span class="keycap">Z</span></span> | Undo the last operation |
| <span class="guimenuitem"><span class="accel">R</span>edo</span> | <span class="keycombo"><span class="keycap">Shift</span>+<span class="keycap">Ctrl</span>+<span class="keycap">Z</span></span> | Redo the last operation |
| <span class="guimenuitem">Cu<span class="accel">t</span></span> | <span class="keycombo"><span class="keycap">Ctrl</span>+<span class="keycap">X</span></span> | Cut the selected area and store it in the clipboard |
| <span class="guimenuitem"><span class="accel">C</span>opy</span> | <span class="keycombo"><span class="keycap">Ctrl</span>+<span class="keycap">C</span></span> | Copy the selected area into the clipboard |
| <span class="guimenuitem"><span class="accel">P</span>aste</span> | <span class="keycombo"><span class="keycap">Ctrl</span>+<span class="keycap">V</span></span> | Paste contents of clipboard at mouse/cursor position |
| <span class="guimenuitem"><span class="accel">D</span>uplicate</span> | <span class="keycombo"><span class="keycap">Ctrl</span>+<span class="keycap">U</span></span> | Duplicate the currently-selected items and add them to the same window, without affecting the clipboard |
| <span class="guimenuitem">Select <span class="accel">A</span>ll</span> | <span class="keycombo"><span class="keycap">Ctrl</span>+<span class="keycap">A</span></span> | Select everything in focused control or window |
| <span class="guimenuitem">In<span class="accel">v</span>ert Selection</span> | <span class="keycombo"><span class="keycap">Ctrl</span>+<span class="keycap">I</span></span> | Select everything in focused control or window that was previously unselected, and deselect everything that was previously selected |
| <span class="guimenuitem"><span class="accel">D</span>elete</span> | <span class="keycap">Del</span> | Delete selection |
| <span class="guimenuitem"><span class="accel">F</span>ind...</span> | <span class="keycombo"><span class="keycap">Ctrl</span>+<span class="keycap">F</span></span> | Find matches in the current document, highlighting them in-place |
| <span class="guimenuitem"><span class="accel">S</span>earch...</span> | <span class="keycombo"><span class="keycap">Ctrl</span>+<span class="keycap">F</span></span> (see note below) | Search for matches in multiple documents, files or other external sources |
| <span class="guimenuitem">Find Ne<span class="accel">x</span>t</span> | <span class="keycombo"><span class="keycap">Ctrl</span>+<span class="keycap">G</span></span> | Find the next match |
| <span class="guimenuitem"><span class="accel">R</span>eplace...</span> | <span class="keycombo"><span class="keycap">Ctrl</span>+<span class="keycap">H</span></span> | Find and replace matches |
| <span class="guimenuitem">R<span class="accel">e</span>name</span> | <span class="keycap">F2</span> | Switch the selected item's label into edit mode, allowing user to type in a new name. |
{tablestyle="border: solid 1px;" summary="Standard GNOME application shortcut keys and access keys - Edit menu" class="table-pgwide" colsep="0,1" thstyle="text-align: left;" tdstyle="text-align: left;"}
{{< /table >}}

{{< admonition type="note" title=`Find and Search` >}}
If your application requires both <span class="menuchoice"><span class="guimenu">Edit</span> ▸ <span class="guimenuitem">Find</span></span> and <span class="menuchoice"><span class="guimenu">Edit</span> ▸ <span class="guimenuitem">Search</span></span> menu items, use <span class="keycombo"><span class="keycap">Shift</span>+<span class="keycap">Ctrl</span>+<span class="keycap">F</span></span> as the shortcut for <span class="guimenuitem">Search</span>.
{{< /admonition >}}

{{< table label="Table 10-7" title=`Standard GNOME application shortcut keys and access keys - View menu` >}}
| Function | Shortcut | Description |
|---|---|---|
| <span class="guimenuitem">Zoom <span class="accel">I</span>n</span> | <span class="keycombo"><span class="keycap">Ctrl</span>+<span class="keysym">Plus</span></span> | Zoom in on the document |
| <span class="guimenuitem">Zoom <span class="accel">O</span>ut</span> | <span class="keycombo"><span class="keycap">Ctrl</span>+<span class="keysym">Minus</span></span> | Zoom out of the document |
| <span class="guimenuitem"><span class="accel">N</span>ormal Size</span> | <span class="keycombo"><span class="keycap">Ctrl</span>+<span class="keysym">0</span></span> | Restore to zoom level to normal size (generally 100%) |
| <span class="guimenuitem"><span class="accel">R</span>efresh</span> | <span class="keycombo"><span class="keycap">Ctrl</span>+<span class="keycap">R</span></span> | Redraw current view of document, without checking if content has changed |
| <span class="guimenuitem"><span class="accel">R</span>eload</span> | <span class="keycombo"><span class="keycap">Ctrl</span>+<span class="keycap">R</span></span> (see note below) | Reload the current document, updating content from source if necessary |
| <span class="guimenuitem">Pr<span class="accel">o</span>perties</span> | <span class="keycombo"><span class="keycap">Alt</span>+<span class="keycap">Enter</span></span> | Display the selected object's Properties window. May alternatively appear on the <span class="guimenu">File</span> menu if the document itself is the only object in the application whose properties can be inspected. |
{tablestyle="border: solid 1px;" summary="Standard GNOME application shortcut keys and access keys - View menu" class="table-pgwide" colsep="0,1" thstyle="text-align: left;" tdstyle="text-align: left;"}
{{< /table >}}

{{< admonition type="note" title=`Reload and Refresh` >}}
If your application requires both <span class="menuchoice"><span class="guimenu">View</span> ▸ <span class="guimenuitem">Reload</span></span> and <span class="menuchoice"><span class="guimenu">View</span> ▸ <span class="guimenuitem">Refresh</span></span> menu items, use <span class="keycombo"><span class="keycap">Shift</span>+<span class="keycap">Ctrl</span>+<span class="keycap">R</span></span> as the shortcut for <span class="guimenuitem">Reload</span>.
{{< /admonition >}}

{{< table label="Table 10-8" title=`Standard GNOME application shortcut keys and access keys - Bookmarks menu` >}}
| Function | Shortcut | Description |
|---|---|---|
| <span class="guimenuitem">Add <span class="accel">B</span>ookmark</span> | <span class="keycombo"><span class="keycap">Ctrl</span>+<span class="keycap">D</span></span> | Add a bookmark for the current location |
| <span class="guimenuitem"><span class="accel">E</span>dit Bookmarks...</span> | <span class="keycombo"><span class="keycap">Ctrl</span>+<span class="keycap">B</span></span> (see note below) | Open a window in which the user can edit and organise saved bookmarks |
{tablestyle="border: solid 1px;" summary="Standard GNOME application shortcut keys and access keys - Bookmarks menu" class="table-pgwide" colsep="0,1" thstyle="text-align: left;" tdstyle="text-align: left;"}
{{< /table >}}

{{< admonition type="note" title=`Bold and Edit Bookmarks` >}}
If your application requires both <span class="menuchoice"><span class="guimenu">Format</span> ▸ <span class="guimenuitem">Bold</span></span> and <span class="menuchoice"><span class="guimenu">Bookmarks</span> ▸ <span class="guimenuitem">Edit Bookmarks...</span></span> menu items, use <span class="keycombo"><span class="keycap">Shift</span>+<span class="keycap">Ctrl</span>+<span class="keycap">D</span></span> as the shortcut for <span class="guimenuitem">Edit Bookmarks</span>.
{{< /admonition >}}

{{< table label="Table 10-9" title=`Standard GNOME application shortcut keys and access keys - Go menu` >}}
| Function | Shortcut | Description |
|---|---|---|
| <span class="guimenuitem"><span class="accel">B</span>ack</span> | <span class="keycombo"><span class="keycap">Alt</span>+<span class="keysym">Left</span></span> | Go to the previous location in the navigation chain |
| <span class="guimenuitem">Ne<span class="accel">x</span>t</span> | <span class="keycombo"><span class="keycap">Alt</span>+<span class="keysym">Right</span></span> | Go to the next location in the navigation chain |
| <span class="guimenuitem"><span class="accel">U</span>p</span> | <span class="keycombo"><span class="keycap">Alt</span>+<span class="keysym">Up</span></span> | Go up one level in the navigation hierarchy |
| <span class="guimenuitem"><span class="accel">H</span>ome</span> | <span class="keycombo"><span class="keycap">Alt</span>+<span class="keysym">Home</span></span> | Go to the starting page defined by the user or application |
| <span class="guimenuitem"><span class="accel">L</span>ocation...</span> | <span class="keycombo"><span class="keycap">Ctrl</span>+<span class="keysym">L</span></span> | Present or focus an entry field into which the user can type a new address or location to view |
{tablestyle="border: solid 1px;" summary="Standard GNOME application shortcut keys and access keys - Go menu" class="table-pgwide" colsep="0,1" thstyle="text-align: left;" tdstyle="text-align: left;"}
{{< /table >}}

{{< table label="Table 10-10" title=`Standard GNOME application shortcut keys and access keys - Format menu` >}}
| Function | Shortcut | Description |
|---|---|---|
| <span class="guimenuitem"><span class="accel">B</span>old</span> | <span class="keycombo"><span class="keycap">Ctrl</span>+<span class="keycap">B</span></span> | Make selected text bold/regular |
| <span class="guimenuitem"><span class="accel">U</span>nderline</span> | <span class="keycombo"><span class="keycap">Ctrl</span>+<span class="keycap">U</span></span> | Underline/remove underline from selected text |
| <span class="guimenuitem"><span class="accel">I</span>talic</span> | <span class="keycombo"><span class="keycap">Ctrl</span>+<span class="keycap">I</span></span> | Make selected text italic/regular |
{tablestyle="border: solid 1px;" summary="Standard GNOME application shortcut keys and access keys - Format menu" class="table-pgwide" colsep="0,1" thstyle="text-align: left;" tdstyle="text-align: left;"}
{{< /table >}}

{{< table label="Table 10-11" title=`Standard GNOME application shortcut keys and access keys - Help menu` >}}
| Function | Shortcut | Description |
|---|---|---|
| <span class="guimenuitem"><span class="accel">C</span>ontents</span> | <span class="keycap">F1</span> | Show help contents page for the current application |
{tablestyle="border: solid 1px;" summary="Standard GNOME application shortcut keys and access keys - Help menu" class="table-pgwide" colsep="0,1" thstyle="text-align: left;" tdstyle="text-align: left;"}
{{< /table >}}

{{< autotoc node="input-keyboard#standard-shortcuts" >}}

### 10.2.4.1. Standard Window Manager Shortcut Keys {#window-manager-navigation}

The following shortcut keys are used by many window managers, and should not normally be over-ridden by your application.

{{< table label="Table 10-12" title=`Standard window manager shortcut keys and access keys` >}}
| Function | Shortcut | Description |
|---|---|---|
| Switch primary windows | <span class="keycombo"><span class="keycap">Alt</span>+<span class="keycap">Tab</span></span>, <span class="keycombo"><span class="keycap">Shift</span>+<span class="keycap">Alt</span>+<span class="keycap">Tab</span></span> | Switch focus to the next or previous top level window on the desktop |
| Switch panels | <span class="keycombo"><span class="keycap">Ctrl</span>+<span class="keycap">Alt</span>+<span class="keycap">Tab</span></span>, <span class="keycombo"><span class="keycap">Shift</span>+<span class="keycap">Ctrl</span>+<span class="keycap">Alt</span>+<span class="keycap">Tab</span></span> | Switch focus to the next or previous panel on the desktop |
| Log out | <span class="keycombo"><span class="keycap">Ctrl</span>+<span class="keycap">Alt</span>+<span class="keycap">Del</span></span> | Open the session logout confirmation dialog |
| Window menu | <span class="keycombo"><span class="keycap">Alt</span>+<span class="keycap">Space</span></span> | Open the window menu |
| <span class="guimenuitem"><span class="accel">C</span>lose</span> | <span class="keycombo"><span class="keycap">Alt</span>+<span class="keycap">F4</span></span> | Close the focused window |
| <span class="guimenuitem"><span class="accel">R</span>estore</span> | <span class="keycombo"><span class="keycap">Alt</span>+<span class="keycap">F5</span></span> | Restore the focused to its previous size |
| <span class="guimenuitem"><span class="accel">S</span>witch secondary windows</span> | <span class="keycombo"><span class="keycap">Alt</span>+<span class="keycap">F6</span></span>, <span class="keycombo"><span class="keycap">Shift</span>+<span class="keycap">Alt</span>+<span class="keycap">F6</span></span> | Switch focus to the next or previous secondary window associated with the application () |
| <span class="guimenuitem"><span class="accel">M</span>ove</span> | <span class="keycombo"><span class="keycap">Alt</span>+<span class="keycap">F7</span></span> | Move the focused window |
| <span class="guimenuitem">Re<span class="accel">s</span>ize</span> | <span class="keycombo"><span class="keycap">Alt</span>+<span class="keycap">F8</span></span> | Resize the focused window |
| <span class="guimenuitem">Mi<span class="accel">n</span>imize</span> | <span class="keycombo"><span class="keycap">Alt</span>+<span class="keycap">F9</span></span> | Minimze the focused window |
| <span class="guimenuitem">Ma<span class="accel">x</span>imize</span> | <span class="keycombo"><span class="keycap">Alt</span>+<span class="keycap">F10</span></span> | Maximize the focused window |
| <span class="guimenuitem"><span class="accel">F</span>ull Screen</span> | <span class="keycombo"><span class="keycap">Ctrl</span>+<span class="keycap">F11</span></span> | Show the window in full screen mode, with no border, menubar, toolbar or statusbar |
{tablestyle="border: solid 1px;" summary="Standard window manager shortcut keys and access keys" class="table-pgwide" colsep="0,1" thstyle="text-align: left;" tdstyle="text-align: left;"}
{{< /table >}}

### 10.2.4.2. Standard Widget Navigation Shortcut Keys {#widget-navigation}

The following shortcut keys are reserved for keyboard navigation use by the various widgets used in GNOME, and should not normally be over-ridden by your application.

{{< table label="Table 10-13" title=`Standard GNOME keyboard navigation keys for widgets` >}}
| Key | Function |
|---|---|
| <span class="keycap">Tab</span>, <span class="keycombo"><span class="keycap">Shift</span>+<span class="keycap">Tab</span></span> | Moves keyboard focus to next/previous control |
| <span class="keycombo"><span class="keycap">Ctrl</span>+<span class="keycap">Tab</span></span>, <span class="keycombo"><span class="keycap">Shift</span>+<span class="keycap">Ctrl</span>+<span class="keycap">Tab</span></span> | Moves keyboard focus out of enclosing widget to next/previous control, in those situations where Tab alone has another function (e.g. GtkTextView) |
| <span class="keycombo"><span class="keycap">Ctrl</span>+<span class="keycap">F1</span></span> | Pop up tooltip for currently-focused control |
| <span class="keycombo"><span class="keycap">Shift</span>+<span class="keycap">F1</span></span> | Show context-sensitive help for currently-focused window or control |
| <span class="keycap">F6</span>, <span class="keycombo"><span class="keycap">Shift</span>+<span class="keycap">F6</span></span> | Give focus to next/previous pane in a GtkPaned window |
| <span class="keycap">F8</span> | Give focus to splitter bar in paned window |
| <span class="keycap">F10</span> | Give focus to window's menu bar |
| <span class="keycombo"><span class="keycap">Shift</span>+<span class="keycap">F10</span></span> | Pop up contextual menu for currently-selected objects |
| <span class="keysym">Space</span> | Toggle selected state of focused check box, radio button, or toggle button |
| <span class="keysym">Return</span> | Activate focused button, menu item etc. |
| <span class="keycap">Home</span>, <span class="keycap">End</span> | Select/move to first item in selected widget |
| <span class="keycap">PageUp</span>, <span class="keycombo"><span class="keycap">Ctrl</span>+<span class="keycap">PageUp</span></span>, <span class="keycap">PageDown</span>, <span class="keycombo"><span class="keycap">Ctrl</span>+<span class="keycap">PageDown</span></span> | Scroll selected view by one page up/left/down/right |
{tablestyle="border: solid 1px;" summary="Standard GNOME keyboard navigation keys for widgets" class="table-pgwide" colsep="0" thstyle="text-align: left;" tdstyle="text-align: left;"}
{{< /table >}}

### 10.2.4.3. Additional Widget Navigation Shortcut Keys {#additional-widget-navigation}

The following emacs-style navigation shortcut keys are still available in GNOME 2.0 text entry fields (by selecting the "emacs" scheme in the GNOME <span class="guilabel">Keyboard Shortcuts</span> preferences dialog), but are disabled by default. Since some users will still want to use them, do not over-ride them for your own purposes in any situations where a text entry control has focus.

{{< table label="Table 10-14" title=`Emacs-style navigation keys for widgets` >}}
| Key | Function |
|---|---|
| <span class="keycombo"><span class="keycap">Ctrl</span>+<span class="keycap">A</span></span> | Move cursor to beginning of line |
| <span class="keycombo"><span class="keycap">Ctrl</span>+<span class="keycap">D</span></span> | Delete character following/under cursor |
| <span class="keycombo"><span class="keycap">Ctrl</span>+<span class="keycap">E</span></span> | Move cursor to end of line |
| <span class="keycombo"><span class="keycap">Ctrl</span>+<span class="keycap">K</span></span> | Delete from cursor to end of line |
| <span class="keycombo"><span class="keycap">Ctrl</span>+<span class="keycap">U</span></span> | Delete current line |
| <span class="keycombo"><span class="keycap">Ctrl</span>+<span class="keycap">W</span></span> | Cut to clipboard |
| <span class="keycombo"><span class="keycap">Ctrl</span>+<span class="keycap">Y</span></span> | Paste from clipboard |
| <span class="keycombo"><span class="keycap">Ctrl</span>+<span class="keysym">Space</span></span> | Set mark |
| <span class="keycombo"><span class="keycap">Ctrl</span>+<span class="keycap">Del</span></span>, <span class="keycombo"><span class="keycap">Alt</span>+<span class="keycap">D</span></span> | Delete from cursor to end of word |
| <span class="keycombo"><span class="keycap">Ctrl</span>+<span class="keysym">Backspace</span></span> | Delete from cursor to start of word |
| <span class="keycombo"><span class="keycap">Alt</span>+<span class="keysym">Space</span></span> | Delete all whitespace around cursor, reinsert single space |
| <span class="keycombo"><span class="keycap">Alt</span>+<span class="keycap">\\</span></span> | Delete all whitespace around cursor |
{tablestyle="border: solid 1px;" summary="Emacs-style navigation keys for widgets" class="table-pgwide" colsep="0" thstyle="text-align: left;" tdstyle="text-align: left;"}
{{< /table >}}

## 10.2.5. Keyboard Interaction with Panel Applications (Applets) {#keynav-applets}

Panels have been fully keyboard navigable since GNOME 2.0. Since your panel application can gain keyboard focus, you must ensure that it is also keyboard navigable.

The rules for panel application keyboard navigation are mostly the same as those for any other window. However, there is one imporant difference:

- Do *not* use the the <span class="keycap">Tab</span> key as the means of moving focus between controls in a panel application. Use the arrow keys for this purpose instead.

When an object on a panel has focus, the <span class="keycap">Tab</span> key normally moves focus to the next object on the panel. If your panel application also used <span class="keycap">Tab</span> for its own internal navigation, the user would have to press <span class="keycombo"><span class="keycap">Ctrl</span>+<span class="keycap">Tab</span></span> to move focus out of your panel application instead. This inconsistency would be detremental to the user experience.
