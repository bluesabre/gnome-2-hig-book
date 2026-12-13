---
title: "Standard Menus"
description: "The standard GNOME menus and items, from File, Edit and View to Help, with their labels, order, shortcuts and behavior."
url: "/menus-standard.html"
division: "sect1"
heading: "Standard Menus"
headingClass: "sect1 title"
anchor: "menus-standard"
---
Most applications have many functions in common, such as <span class="guimenu">Cut</span>, <span class="guimenu">Copy</span>, <span class="guimenu">Paste</span> and <span class="guimenu">Quit</span>. To aid learning and memorability, these menu items, and the menus on which they appear, must appear with the same labels and in the same order in every application. The same commands must also behave the same way in different applications, to avoid surprising the user.

This section details the most common menus, menu items and their behaviors. You will not need all of these menus or menu items in every application you write, but do preserve the order of the menu titles and of the menu items that you do use.

{{< list kind="ul" title=`Guidelines` >}}
- Place application-specific menus after the <span class="guimenu">Format</span> menu and before the <span class="guimenu">Go</span> menu
- Place application-specific menu items towards the middle of a standard menu, unless they logically fit with one of the standard groups already on the menu.
{{< /list >}}

{{< figure id="generic-menu-bar" label="Figure 4-9" title=`A menubar showing all the standard menu titles in their correct order` >}}
![A menubar showing all the standard menu titles in their correct order](images/menus-application.png)
{width="454"}
{{< /figure >}}

{{< autotoc node="menus-standard" >}}

## 4.4.1. File {#the-file-menu}

The <span class="guimenu">File</span> menu contains commands that operate on the current document. It is the left-most item in the menubar because of its importance and frequency of use, and because it is a relevant menu in many applications. Historically, because most applications already had this menu, and because the distinction between closing documents and closing windows became blurred over time, the <span class="guimenu">File</span> menu has also become the standard location for <span class="guimenuitem">Quit</span>.

The items on the <span class="guimenu">File</span> menu are generally ordered by locality, closest first. That is, items to save or load from file, followed by printing, followed by sending to a remote user. Try to maintain this ordering if you have to add new items to the menu.

If your application does not operate on documents, name this item for the type of object it displays. For example, many games should have a <span class="guimenu">Game</span> instead of a <span class="guimenu">File</span> menu. However, place the <span class="guimenuitem">Quit</span> menu item last on this menu nonetheless.

{{< figure id="generic-file-menu" label="Figure 4-10" title=`A generic File menu` >}}
![A generic File menu](images/menus-file.png)
{width="290"}
{{< /figure >}}

{{< autotoc node="menus-standard#the-file-menu" >}}

### 4.4.1.1. Creation and Opening Operations {#creation-and-opening-operations}

{{< table label="Table 4-1" title=`Creation and Opening operation menu items` >}}
<table style="border: solid 1px;" summary="Creation and Opening operation menu items ">
<thead><tr>
<th class="td-colsep" style="text-align: left;">Label</th>
<th class="td-colsep" style="text-align: left;">Shortcut</th>
<th style="text-align: left;">Description</th>
</tr></thead>
<tbody valign="top">
<tr>
<td class="td-colsep" style="text-align: left;vertical-align: top;"><span class="guimenuitem"><span class="accel">N</span>ew</span></td>
<td class="td-colsep" style="text-align: left;vertical-align: top;"><span class="keycombo"><span class="keycap">Ctrl</span>+<span class="keycap">N</span></span></td>
<td style="text-align: left;vertical-align: top;">Creates a new document. Open a new primary window, with the title <span class="replaceable">Document name</span>, containing a blank document.  How this window is displayed, e.g. as a tab or a separate window, is up to the window manager.
			<p class="para block">If your application can create a number of different types of document, you can make the <span class="guimenuitem"><span class="accel">N</span>ew</span> item a submenu, containing a menu item for each type. Label these items <span class="guimenuitem">New <span class="replaceable">document type</span></span>, make the first entry in the submenu the most commonly used document type, and give it the <span class="keycombo"><span class="keycap">Ctrl</span>+<span class="keycap">N</span></span> shortcut.</p>
<p class="para block">Note: A blank document will not necessarily be completely blank. For example, a document created from a template may already contain some data.</p>
</td>
</tr>
<tr class="tr-shade">
<td class="td-colsep" style="text-align: left;vertical-align: top;"><span class="guimenuitem"><span class="accel">O</span>pen...</span></td>
<td class="td-colsep" style="text-align: left;vertical-align: top;"><span class="keycombo"><span class="keycap">Ctrl</span>+<span class="keycap">O</span></span></td>
<td style="text-align: left;vertical-align: top;">Opens an existing document in a new window. Present the user with a standard Open File dialog  from which they can choose an existing file. If the chosen file is already open in the application, raise that window instead of opening a new one. 
			</td>
</tr>
</tbody>
</table>
{{< /table >}}

### 4.4.1.2. Saved State Operations {#saved-state-operations}

{{< table label="Table 4-2" title=`Saved State Operation menu items` >}}
<table style="border: solid 1px;" summary="Saved State Operation menu items">
<thead><tr>
<th class="td-colsep" style="text-align: left;">Label</th>
<th class="td-colsep" style="text-align: left;">Shortcut</th>
<th style="text-align: left;">Description</th>
</tr></thead>
<tbody valign="top">
<tr>
<td class="td-colsep" style="text-align: left;vertical-align: top;"><span class="guimenuitem"><span class="accel">S</span>ave</span></td>
<td class="td-colsep" style="text-align: left;vertical-align: top;"><span class="keycombo"><span class="keycap">Ctrl</span>+<span class="keycap">S</span></span></td>
<td style="text-align: left;vertical-align: top;">Saves the document with its current filename. If the document already has a filename associated with it, save the document immediately without any further interaction from the user. If there are any additional options involved in saving a file (eg. DOS or UNIX-style line endings in a text file), prompt for these first time the document is saved, but subsequently use the same values each time until the user changes them.
		<span class="para">If the document has no current filename or is read-only, selecting this item should be the same as selecting <span class="guimenuitem">Save As</span>.</span>
</td>
</tr>
<tr class="tr-shade">
<td class="td-colsep" style="text-align: left;vertical-align: top;"><span class="guimenuitem">Save <span class="accel">A</span>s...</span></td>
<td class="td-colsep" style="text-align: left;vertical-align: top;"><span class="keycombo"><span class="keycap">Shift</span>+<span class="keycap">Ctrl</span>+<span class="keycap">S</span></span></td>
<td style="text-align: left;vertical-align: top;">Saves the document with a new filename. Present the user with the standard Save As dialog, and save the file with the chosen file name. </td>
</tr>
<tr>
<td class="td-colsep" style="text-align: left;vertical-align: top;"><span class="guimenuitem">S<span class="accel">a</span>ve a Copy...</span></td>
<td class="td-colsep" style="text-align: left;vertical-align: top;">None</td>
<td style="text-align: left;vertical-align: top;">Prompts the user to enter a filename, with which a copy of the document is then saved.  Do not alter either the view or the filename of the original document.  All subsequent changes are still made to the original document until the user specifies otherwise, for example by choosing the <span class="guimenuitem">Save As</span> command.
		<p class="para block"> Like the <span class="guimenuitem">Save As</span> dialog, the <span class="guimenuitem">Save a Copy</span> dialog may present different ways to save the data. For example, an image may be saved in a native format or as a PNG.</p>
</td>
</tr>
<tr class="tr-shade">
<td class="td-colsep" style="text-align: left;vertical-align: top;"><span class="guimenuitem"><span class="accel">R</span>evert</span></td>
<td class="td-colsep" style="text-align: left;vertical-align: top;">None</td>
<td style="text-align: left;vertical-align: top;">Reverts the document to the last saved state. Present the user with a warning that all changes will be lost, and offer the option of cancelling before reloading the file.</td>
</tr>
<tr>
<td class="td-colsep" style="text-align: left;vertical-align: top;"><span class="guimenuitem">Save <span class="accel">V</span>ersion...</span></td>
<td class="td-colsep" style="text-align: left;vertical-align: top;">None</td>
<td style="text-align: left;vertical-align: top;">An alternative to the <span class="guimenuitem">Save a Copy</span> command.  Only use this item in conjunction with the <span class="guimenuitem">Restore Version</span>.  command.</td>
</tr>
<tr class="tr-shade">
<td class="td-colsep" style="text-align: left;vertical-align: top;"><span class="guimenuitem">R<span class="accel">e</span>store Version...</span></td>
<td class="td-colsep" style="text-align: left;vertical-align: top;">None</td>
<td style="text-align: left;vertical-align: top;">Prompts the user for a version of the current document to be restored. Present the user with with a warning that all changes will be lost, and offer the option of cancelling before restoring the version. Only use this item in conjunction with the <span class="guimenuitem">Save Version</span> command.</td>
</tr>
<tr>
<td class="td-colsep" style="text-align: left;vertical-align: top;"><span class="guimenuitem"><span class="accel">V</span>ersions...</span></td>
<td class="td-colsep" style="text-align: left;vertical-align: top;">None</td>
<td style="text-align: left;vertical-align: top;">An alternative to the <span class="guimenuitem">Save Version</span> and <span class="guimenuitem">Restore Version</span> commands. Use this when more utilities, such as a diff, are available.</td>
</tr>
</tbody>
</table>
{{< /table >}}

### 4.4.1.3. Export Operations {#export-operations}

{{< table label="Table 4-3" title=`Export Operation menu items` >}}
| Label | Shortcut | Description |
|---|---|---|
| <span class="guimenuitem">Page Set<span class="accel">u</span>p</span> | None | Allows the user to control print-related settings. Present the user with a dialog allowing the user to set such options as portrait or landscape format, margins, and so on. |
| <span class="guimenuitem">Print Previe<span class="accel">w</span></span> | <span class="keycombo"><span class="keycap">Shift</span>+<span class="keycap">Ctrl</span>+<span class="keycap">P</span></span> | Shows the user what the printed document will look like. Present a new window containing an accruate represenation of the appearance of the document as it would be printed. The libgnomeprintui library provides a standard Print Preview window that you should use if possible. |
| <span class="guimenuitem"><span class="accel">P</span>rint...</span> | <span class="keycombo"><span class="keycap">Ctrl</span>+<span class="keycap">P</span></span> | Prints the current document. Present the user with a dialog allowing them to set options like the page range to be printed, the printer to be used, and so on. The dialog must contain a button labelled <span class="guibutton">Print</span> that starts printing and closes the dialog. The <span class="filename">libgnomeprintui</span> library provides a standard Print dialog that you should use if possible. |
| <span class="guimenuitem">S<span class="accel">e</span>nd To...</span> | <span class="keycombo"><span class="keycap">Ctrl</span>+<span class="keycap">M</span></span> | Provides the user a means to attach or send the current document as an email or email attachment, depending on its format. You may provide more than one <span class="guimenuitem">Send</span> item depending on which options are available. If there are more than two such items, move them into a submenu. For example, if only <span class="guimenuitem">Send by Email</span> and <span class="guimenuitem">Send by Fax</span> are available, leave them on the top-level menu If there is a third option, such as <span class="guimenuitem">Send by FTP</span>, place all the options in a <span class="guimenuitem">Send</span> submenu. |
{tablestyle="border: solid 1px;" summary="Export Operation menu items" tbodyvalign="top" colsep="0,1" thstyle="text-align: left;" tdstyle="text-align: left;vertical-align: top;"}
{{< /table >}}

### 4.4.1.4. File Properties {#file-properties}

{{< table label="Table 4-4" title=`Properties menu items` >}}
| Label | Shortcut | Description |
|---|---|---|
| <span class="guimenuitem">Proper<span class="accel">t</span>ies</span> | <span class="keycombo"><span class="keycap">Alt</span>+<span class="keycap">Return</span></span> | Opens the document's <span class="guilabel">Properties</span> window. This may contain editable information, such as the document author's name, or read-only information, such as the number of words in the document, or a combination of both. The <span class="keycombo"><span class="keycap">Alt</span>+<span class="keycap">Return</span></span> shortcut should not be provided where <span class="keycap">Return</span> is most frequently used to insert a new line. |
{tablestyle="border: solid 1px;" summary="Properties menu items" tbodyvalign="top" colsep="0,1" thstyle="text-align: left;" tdstyle="text-align: left;vertical-align: top;"}
{{< /table >}}

### 4.4.1.5. Closing Operations {#closing-operations}

{{< table label="Table 4-5" title=`Closing Operation menu items` >}}
<table style="border: solid 1px;" summary="Closing Operation menu items">
<thead><tr>
<th class="td-colsep" style="text-align: left;">Label</th>
<th class="td-colsep" style="text-align: left;">Shortcut</th>
<th style="text-align: left;">Description</th>
</tr></thead>
<tbody valign="top">
<tr>
<td class="td-colsep" style="text-align: left;vertical-align: top;"><span class="guimenuitem"><span class="accel">C</span>lose</span></td>
<td class="td-colsep" style="text-align: left;vertical-align: top;"><span class="keycombo"><span class="keycap">Ctrl</span>+<span class="keycap">W</span></span></td>
<td style="text-align: left;vertical-align: top;">Closes the current document. If it has unsaved changes, present the user with a <a class="link" href="windows-alert.html#alerts-confirmation" title="Confirmation Alerts">confirmation alert</a> giving the option to save changes, discard them, or cancel the action without closing or saving the document.
		<p class="para block">If the window you are closing is the last open document in the application, the correct action depends on your application type:</p>
<div class="block list itemizedlist"><ul class="itemizedlist">
<li class="li-first"><span class="para">Single document interface: close the application</span></li>
<li><span class="para">Controlled single document interface: leave only the control window open</span></li>
<li><span class="para">Multiple document interface: close the current document and create a new blank document</span></li>
</ul></div>
</td>
</tr>
<tr class="tr-shade">
<td class="td-colsep" style="text-align: left;vertical-align: top;"><span class="guimenuitem"><span class="accel">Q</span>uit</span></td>
<td class="td-colsep" style="text-align: left;vertical-align: top;"><span class="keycombo"><span class="keycap">Ctrl</span>+<span class="keycap">Q</span></span></td>
<td style="text-align: left;vertical-align: top;">
<p class="para block block-first">Closes the application. If there are unsaved changes in any open documents, present the user with a <a class="link" href="windows-alert.html#alerts-confirmation" title="Confirmation Alerts">confirmation alert</a> for each affected document, giving the option to save the changes, discard them, or cancel. If there are no unsaved changes, close the application immediately without presenting any further messages or dialogs.</p>
<p class="para block">In particular, non-document based applications, for example a game or a calculator, should save their state and exit immediately.  This state should be restored the next time the application is started.</p>
</td>
</tr>
</tbody>
</table>
{{< /table >}}

## 4.4.2. Edit {#menu-standard-edit}

The <span class="guimenu">Edit</span> menu contains items relating to editing both the document (clipboard handling, search and replace, and inserting special objects) and the user's preferences. Preferences are edited here rather than on a <span class="guimenu">Settings</span> menu, because:

- most applications' preferences windows are accessed via a single menu item, and single-item menus offer poor usability
- most applications already contain a suitable <span class="guimenu">Edit</span> menu.

{{< figure id="generic-edit-menu" label="Figure 4-11" title=`A generic Edit menu` >}}
![A generic Edit menu](images/menus-edit.png)
{width="226"}
{{< /figure >}}

{{< autotoc node="menus-standard#menu-standard-edit" >}}

### 4.4.2.1. Modification History {#modification-history}

Document-based applications should maintain a history of modifications to a document and the state of the document between each action. The <span class="guimenuitem">Undo</span> and <span class="guimenuitem">Redo</span> commands move backwards and forwards through this history.

{{< table label="Table 4-6" title=`Modification History menu items` >}}
<table style="border: solid 1px;" summary="Modification History menu items ">
<thead><tr>
<th class="td-colsep" style="text-align: left;">Label</th>
<th class="td-colsep" style="text-align: left;">Shortcut</th>
<th style="text-align: left;">Description</th>
</tr></thead>
<tbody valign="top">
<tr>
<td class="td-colsep" style="text-align: left;vertical-align: top;"><span class="guimenuitem"><span class="accel">U</span>ndo <span class="replaceable">action</span></span></td>
<td class="td-colsep" style="text-align: left;vertical-align: top;"><span class="keycombo"><span class="keycap">Ctrl</span>+<span class="keycap">Z</span></span></td>
<td style="text-align: left;vertical-align: top;">Undoes the effect of the previous action in the undo history list. Revert the document to its state before the previous action was performed. If your application supports undo, and the user undoes all changes since it was last saved, treat the document as unmodified.
		<span class="para">Note: provide a separate <span class="guimenuitem">Undo</span> and <span class="guimenuitem">Redo</span> menu item even if your application only supports one level of undo.</span>
</td>
</tr>
<tr class="tr-shade">
<td class="td-colsep" style="text-align: left;vertical-align: top;"><span class="guimenuitem"><span class="accel">R</span>edo <span class="replaceable">action</span></span></td>
<td class="td-colsep" style="text-align: left;vertical-align: top;"><span class="keycombo"><span class="keycap">Shift</span>+<span class="keycap">Ctrl</span>+<span class="keycap">Z</span></span></td>
<td style="text-align: left;vertical-align: top;">Performs the next action in the undo history list, after the user has moved backwards through the list with the <span class="guimenuitem">Undo</span> command.  Move the user one step forwards again, restoring the document to the state it was in after that action was originally performed.
			<p class="para block">Note: provide a separate <span class="guimenuitem">Undo</span> and <span class="guimenuitem">Redo</span> menu item even if your application only supports one level of undo.</p>
</td>
</tr>
</tbody>
</table>
{{< /table >}}

### 4.4.2.2. Manipulating Selected Data {#manipulating-selected-data}

{{< table label="Table 4-7" title=`Selected Data Manipulation menu items` >}}
| Label | Shortcut | Description |
|---|---|---|
| <span class="guimenuitem">Cu<span class="accel">t</span></span> | <span class="keycombo"><span class="keycap">Ctrl</span>+<span class="keycap">X</span></span> | Removes the selected content and places it onto the clipboard. Visually, remove the content from the document in the same manner as <span class="guimenuitem"><span class="accel">D</span>elete</span>. |
| <span class="guimenuitem"><span class="accel">C</span>opy</span> | <span class="keycombo"><span class="keycap">Ctrl</span>+<span class="keycap">C</span></span> | Copies the selected content onto the clipboard. |
| <span class="guimenuitem"><span class="accel">P</span>aste</span> | <span class="keycombo"><span class="keycap">Ctrl</span>+<span class="keycap">V</span></span> | Inserts the contents of the clipboard into the document. If there is no current selection, use the caret as the insertion point. If there is a current selection, replace it with the clipboard contents. |
| <span class="guimenuitem">Paste <span class="accel">S</span>pecial...</span> | <span class="keycombo"><span class="keycap">Shift</span>+<span class="keycap">Ctrl</span>+<span class="keycap">V</span></span> | Inserts a non-default representation of the clipboard contents into the document. Open a dialog presenting a list of the available formats from which the user can select. For example, if the clipboard contains a PNG file copied from a file manager, the image may be embedded in the document, or a link to the file inserted so that changes to the image on disk are always reflected in the document. |
| <span class="guimenuitem">Du<span class="accel">p</span>licate</span> | <span class="keycombo"><span class="keycap">Ctrl</span>+<span class="keycap">U</span></span> | Creates a duplicate copy of the selected object. Do not prompt for a name for the duplicate object, but give it a sensible default (for example, <span class="filename">Copy of ShoppingList.abw</span>) and allow the user to change it later. Place the duplicate copy as near the original as possible without overlapping it, even if this means breaking the current sort order within the container, so the user sees it immediately. |
| <span class="guimenuitem"><span class="accel">D</span>elete</span> | <span class="keycap">Delete</span> | Removes the selected content without placing it on the clipboard. |
| <span class="guimenuitem">Select <span class="accel">A</span>ll</span> | <span class="keycombo"><span class="keycap">Ctrl</span>+<span class="keycap">A</span></span> | Selects all content in the current document. |
| <span class="guimenuitem"><span class="accel">D</span>eselect All</span> | <span class="keycombo"><span class="keycap">Shift</span>+<span class="keycap">Ctrl</span>+<span class="keycap">A</span></span> | Deselects all content in the current document. Only provide this item in situations when no other method of undoing selection is possible or apparent to the user. For example, in complex graphics applications where selection and deselection is not usually possible simply by using the cursor keys. Note: Do not provide <span class="guimenuitem">Deselect All</span> in text entry fields, as <span class="keycombo"><span class="keycap">Shift</span>+<span class="keycap">Ctrl</span>+<span class="keysym">hex digit</span></span> is used to enter unicode characters so its shortcut will not work. |
{tablestyle="border: solid 1px;" summary="Selected Data Manipulation menu items " tbodyvalign="top" colsep="0,1" thstyle="text-align: left;" tdstyle="text-align: left;vertical-align: top;"}
{{< /table >}}

### 4.4.2.3. Searching and Replacing {#searching-and-replacing}

{{< table label="Table 4-8" title=`Search and Replace menu items` >}}
| Label | Shortcut | Description |
|---|---|---|
| Find... | <span class="keycombo"><span class="keycap">Ctrl</span>+<span class="keycap">F</span></span> | Opens a window or dialog allowing the user to search for specific content in the current document. Highlight each match in-place. If the command allows the user to search for content in places other than the current document, for example other open documents, other documents on disk, or a remote network location, label this item <span class="guimenuitem">Search</span> instead of <span class="guimenuitem">Find</span>. |
| <span class="guimenuitem">Find Ne<span class="accel">x</span>t</span> | <span class="keycombo"><span class="keycap">Ctrl</span>+<span class="keycap">G</span></span> | Selects the next instance of the last Find term in the current document. |
| <span class="guimenuitem">Find Pre<span class="accel">v</span>ious</span> | <span class="keycombo"><span class="keycap">Shift</span>+<span class="keycap">Ctrl</span>+<span class="keycap">G</span></span> | Selects the previous instance of the last Find term in the current document. |
| <span class="guimenuitem"><span class="accel">R</span>eplace...</span> | <span class="keycombo"><span class="keycap">Ctrl</span>+<span class="keycap">H</span></span> | Opens a window or dialog allowing the user to search for specific content in the current document, and replace each occurrence with new content. |
{tablestyle="border: solid 1px;" summary="Search and Replace menu items " tbodyvalign="top" colsep="0,1" thstyle="text-align: left;" tdstyle="text-align: left;vertical-align: top;"}
{{< /table >}}

### 4.4.2.4. Inserting Special Objects {#inserting-special-objects}

Where applicable, provide items on the <span class="guimenu">Edit</span> menu that insert special objects such as images, links, GUI controls or the current date and time.

If you have up to three types of object that can be inserted, add them as individual items to this menu, for example <span class="guimenuitem">Insert Image</span>, or <span class="guimenuitem">Insert External Link</span>. If you have between three and six types, place them on an <span class="menuchoice"><span class="guimenu">Edit</span> ▸ <span class="guimenuitem">Insert</span></span> submenu. If you have more than six, add a separate [<span class="guimenu">Insert</span> menu](menus-standard.html#menu-standard-insert) to the menubar.

### 4.4.2.5. User Preferences {#user-preferences}

{{< table label="Table 4-9" title=`User Preferences menu items` >}}
| Label | Shortcut | Description |
|---|---|---|
| <span class="guimenuitem">Pr<span class="accel">e</span>ferences</span> | None | Opens a [preferences window](windows-utility.html#preference-windows) allowing the user to change preferences for the whole application. Changes will apply to all running and subsequent instances of the application. |
{tablestyle="border: solid 1px;" summary="User Preferences menu items" tbodyvalign="top" colsep="0,1" thstyle="text-align: left;" tdstyle="text-align: left;vertical-align: top;"}
{{< /table >}}

## 4.4.3. View {#menu-standard-view}

The <span class="guimenu">View</span> menu contains only items that affect the user's view of the current document. Do not place any items on the <span class="guimenu">View</span> menu that affect the the content of the current document. (Exception: <span class="menuchoice"><span class="guimenu">View</span> ▸ <span class="guimenuitem">Reload</span></span> may change the current contents if, for example, the document is a webpage that has been recently updated on the server).

{{< figure id="generic-view-menu" label="Figure 4-12" title=`A generic View menu` >}}
![A generic View menu](images/menus-view.png)
{width="166"}
{{< /figure >}}

{{< autotoc node="menus-standard#menu-standard-view" >}}

### 4.4.3.1. Toolbar and Statusbar {#toolbar-and-statusbar}

{{< table label="Table 4-10" title=`Toolbar and Statusbar menu items` >}}
| Label | Shortcut | Description |
|---|---|---|
| <span class="guimenuitem"><span class="accel">T</span>oolbar</span> | None | Shows or hides the application's toolbar. This is a [check box menu item](menus-design.html#menu-item-type-check). Include this item in every application that has a single toolbar. See [Section 5.2 ― Controlling Display and Appearance](toolbars-controlling-display.html) for information on how to deal with multiple toolbars. |
{tablestyle="border: solid 1px;" summary="Toolbar and Statusbar menu items" tbodyvalign="top" colsep="0,1" thstyle="text-align: left;" tdstyle="text-align: left;vertical-align: top;"}
{{< /table >}}

### 4.4.3.2. Content Presentation {#content-presentation}

{{< table label="Table 4-11" title=`Content Presentation menu items` >}}
<table style="border: solid 1px;" summary="Content Presentation menu items">
<thead><tr>
<th class="td-colsep" style="text-align: left;">Label</th>
<th class="td-colsep" style="text-align: left;">Shortcut</th>
<th style="text-align: left;">Description</th>
</tr></thead>
<tbody valign="top">
<tr>
<td class="td-colsep" style="text-align: left;vertical-align: top;"><span class="guimenuitem"><span class="accel">I</span>cons</span></td>
<td class="td-colsep" style="text-align: left;vertical-align: top;">None</td>
<td style="text-align: left;vertical-align: top;">Shows the contents of the selected container as rows and columns of large icons, each with its name underneath.  This is a <a class="link" href="menus-design.html#menu-item-type-radio" title="Radio Button Items">radio button menu item</a>.</td>
</tr>
<tr class="tr-shade">
<td class="td-colsep" style="text-align: left;vertical-align: top;"><span class="guimenuitem"><span class="accel">L</span>ist</span></td>
<td class="td-colsep" style="text-align: left;vertical-align: top;">None</td>
<td style="text-align: left;vertical-align: top;">Shows the contents of the selected container as a list of small icons, possibly in multiple columns, each with its name on its right-hand side.  This is a <a class="link" href="menus-design.html#menu-item-type-radio" title="Radio Button Items">radio button menu item</a>.</td>
</tr>
<tr>
<td class="td-colsep" style="text-align: left;vertical-align: top;"><span class="guimenuitem"><span class="accel">D</span>etails</span></td>
<td class="td-colsep" style="text-align: left;vertical-align: top;">None</td>
<td style="text-align: left;vertical-align: top;">Shows the contents of the selected container as single column of small icons, each with its name on its right-hand side.  Additional columns give extra information about the object each icon represents, for example the size and modification date of files in a file manager.  This is a <a class="link" href="menus-design.html#menu-item-type-radio" title="Radio Button Items">radio button menu item</a>.
			<p class="para block">If your application has no need for both <span class="guimenu">List</span> and <span class="guimenu">Details</span> modes, use the <span class="guimenu">List</span> item for whichever of the two modes you support.</p>
</td>
</tr>
<tr class="tr-shade">
<td class="td-colsep" style="text-align: left;vertical-align: top;"><span class="guimenuitem">S<span class="accel">o</span>rt By...</span></td>
<td class="td-colsep" style="text-align: left;vertical-align: top;">None</td>
<td style="text-align: left;vertical-align: top;">Sorts the contents of an container by user-specified criteria.  Open a dialog allowing the user to choose from pre-defined sort keys (for example, Name, Size, or Modification Date in a file manager), or to specify their own if applicable.</td>
</tr>
<tr>
<td class="td-colsep" style="text-align: left;vertical-align: top;"><span class="guimenuitem"><span class="accel">F</span>ilter...</span></td>
<td class="td-colsep" style="text-align: left;vertical-align: top;">None</td>
<td style="text-align: left;vertical-align: top;">Hides objects that are not of interest to the user.  Open a dialog allowing the user to choose from a list of types of object they want to display, or to enter their own criteria (for example, a regular expression matched against a particular property of the objects).</td>
</tr>
<tr class="tr-shade">
<td class="td-colsep" style="text-align: left;vertical-align: top;"><span class="guimenuitem"><span class="accel">Z</span>oom In</span></td>
<td class="td-colsep" style="text-align: left;vertical-align: top;"><span class="keycombo"><span class="keycap">Ctrl</span>+<span class="keycap">+</span></span></td>
<td style="text-align: left;vertical-align: top;">Zooms into the document.  Make the center of the new view the same as the center of the previous view. </td>
</tr>
<tr>
<td class="td-colsep" style="text-align: left;vertical-align: top;"><span class="guimenuitem">Zoom <span class="accel">O</span>ut</span></td>
<td class="td-colsep" style="text-align: left;vertical-align: top;"><span class="keycombo"><span class="keycap">Ctrl</span>+<span class="keycap">-</span></span></td>
<td style="text-align: left;vertical-align: top;">Zooms out of the document.  Make the center of the new view the same as the center of the previous view.</td>
</tr>
<tr class="tr-shade">
<td class="td-colsep" style="text-align: left;vertical-align: top;"><span class="guimenuitem"><span class="accel">N</span>ormal Size</span></td>
<td class="td-colsep" style="text-align: left;vertical-align: top;"><span class="keycombo"><span class="keycap">Ctrl</span>+<span class="keycap">0</span></span></td>
<td style="text-align: left;vertical-align: top;">Resets the zoom level back to the default value, normally 100%.  Make the center of the new view the same as the center of the previous view.</td>
</tr>
<tr>
<td class="td-colsep" style="text-align: left;vertical-align: top;"><span class="guimenuitem"><span class="accel">B</span>est Fit</span></td>
<td class="td-colsep" style="text-align: left;vertical-align: top;">None</td>
<td style="text-align: left;vertical-align: top;">Makes the document fill the window.  Show the document, or the current page of the document, at as high a zoom level as will fit in the window whilst allowing the whole document or page to be visible without scrolling.</td>
</tr>
<tr class="tr-shade">
<td class="td-colsep" style="text-align: left;vertical-align: top;"><span class="guimenuitem"><span class="accel">R</span>efresh</span></td>
<td class="td-colsep" style="text-align: left;vertical-align: top;"><span class="keycombo"><span class="keycap">Ctrl</span>+<span class="keycap">R</span></span></td>
<td style="text-align: left;vertical-align: top;">Redraws the current view of the document from local storage.  For example, in a web browser application, this would redraw the page from the browser page cache.</td>
</tr>
<tr>
<td class="td-colsep" style="text-align: left;vertical-align: top;"><span class="guimenuitem"><span class="accel">R</span>eload</span></td>
<td class="td-colsep" style="text-align: left;vertical-align: top;"><span class="keycombo"><span class="keycap">Ctrl</span>+<span class="keycap">R</span></span></td>
<td style="text-align: left;vertical-align: top;">Redraws the current view of the document, checking the data source for changes first.  For example, checks the web server for updates to the page before redrawing it.
			<span class="para">If your application requires both <span class="guimenuitem">Reload</span> and <span class="guimenuitem">Refresh</span>, use <span class="keycombo"><span class="keycap">Shift</span>+<span class="keycap">Ctrl</span>+<span class="keycap">R</span></span> as the shortcut for <span class="guimenuitem">Reload</span>.</span>
</td>
</tr>
</tbody>
</table>
{{< /table >}}

## 4.4.4. Insert {#menu-standard-insert}

The <span class="guimenuitem">Insert</span> menu lists the type of special objects that can be inserted into the document at the current caret position, for example images, links, page breaks or GUI objects. Only provide this menu if you have more than about six types of object that can be inserted, otherwise place individual items for each type on the [<span class="guimenu">Edit</span> menu](menus-standard.html#menu-standard-edit).

{{< figure id="generic-insert-menu" label="Figure 4-13" title=`A generic Insert menu` >}}
![A generic Insert menu](images/menus-insert.png)
{width="118"}
{{< /figure >}}

The types of object will vary between applications, but the table below shows some common types that may be applicable.

{{< table label="Table 4-12" title=`Insert menu items` >}}
| Label | Shortcut | Description |
|---|---|---|
| <span class="guimenuitem"><span class="accel">P</span>age Break</span> | None | Inserts a page break at the caret position. Show the page break visually, for example as a dotted line across the page, unless the user has specifically requested not to see them. |
| <span class="guimenuitem"><span class="accel">D</span>ate and Time...</span> | None | Inserts the current date and/or time at the caret position. Open a dialog giving a choice of date and time formats. If applicable, also offer the choice to insert either as plain text, so the specified date and time will always appear in the document, or as a special field that will updated every time the document is opened, refreshed or printed. |
| <span class="guimenuitem">Sy<span class="accel">m</span>bol...</span> | None | Inserts a special symbol, such as a mathematical symbol or foreign character, at the caret position. Open a dialog showing all the available symbols as a table, from which the user can choose. The user must be able to add multiple symbols to the document at one time without having to close and re-open the dialog. |
| <span class="guimenuitem"><span class="accel">S</span>heet...</span> | None | Adds a new sheet to the current workbook. Do not prompt for a name, but choose a sensible default (such as <span class="guilabel">Sheet-2</span>) and allow the user to change it later. |
| <span class="guimenuitem"><span class="accel">R</span>ows...</span> | None | Adds new rows to a table in which one or more rows or cells are currently selected. Open a dialog asking whether to insert rows above or below the current selection, and for any other required information. Copy the row format from the last or first row of the current selection respectively, unless the user specifies otherwise. |
| <span class="guimenuitem"><span class="accel">C</span>olumns...</span> | None | Adds new columns to a table in which one or more columns or cells are currently selected. Open a dialog asking whether to insert columns to the left or right of the current selection, and for any other required information. Copy the column format from the right- or left-most column of the current selection respectively, unless the user specifies otherwise. |
| <span class="guimenuitem"><span class="accel">I</span>mage...</span> | None | Inserts an image into the document from a file. Present a standard Open File dialog filtered on acceptable file types, from which the user can choose an image file to insert. |
| <span class="guimenuitem"><span class="accel">G</span>raph...</span> | None | Inserts a graph into the document. Open a dialog or assistant that allows the user to build (or open from a file) a graph of their choice, using the current selection as an indication of which values, axis labels and data labels to use. |
| <span class="guimenuitem"><span class="accel">F</span>rom FIle...</span> | None | Inserts an object from any acceptable file type, for example plain text, formatted text, or an image. Present a standard Open File dialog filtered on acceptable file types, from which the user can choose a file to insert. |
| <span class="guimenuitem">E<span class="accel">x</span>ternal Link...</span> | None | Inserts a link to an object stored in a different file, or on a remote system. The object is not embedded in or saved with the document, only a link to it. Open a dialog in which the user can type or choose the name of the object, for example a filename or a webpage URL. Show the link in the document in as informative way as possible. For example, show a link to an image as a thumbnail of that image, unless the user specifies otherwise. |
{tablestyle="border: solid 1px;" summary="Insert menu items" tbodyvalign="top" colsep="0,1" thstyle="text-align: left;" tdstyle="text-align: left;vertical-align: top;"}
{{< /table >}}

## 4.4.5. Format {#menu-standard-format}

A <span class="guimenu">Format</span> menu contains commands to change the visual appearance of the document. For example, changing the font, color, or line spacing of a text selection.

The difference between these commands and those on the [<span class="guimenuitem">View</span> menu](menus-standard.html#menu-standard-view) is that changes made with Format commands are persistent and saved as part of the document, for example as HTML or RTF tags.

{{< figure id="generic-format-menu" label="Figure 4-14" title=`A generic Format menu` >}}
![A generic Format menu](images/menus-format.png)
{width="163"}
{{< /figure >}}

Items found on the <span class="guimenu">Format</span> will be very application-specific, but some common items are listed in the table below.

{{< table label="Table 4-13" title=`Format menu items` >}}
| Label | Shortcut | Description |
|---|---|---|
| <span class="guimenuitem"><span class="accel">S</span>tyle...</span> | None | Sets the style attributes of the selected text or objects either individually or to a named, predefined style. Open a dialog allowing the user to set attributes such as bold, italic, size and spacing individually, and to create their own named styles where applicable. |
| <span class="guimenuitem"><span class="accel">F</span>ont...</span> | None | Sets the font properties of the selected text or objects. Open a dialog allowing the user to choose font, size, style, color, or whatever other attributes are applicable. |
| <span class="guimenuitem"><span class="accel">P</span>aragraph...</span> | None | Sets the properties of the selected paragraph. Open a dialog allowing the user to choose style, line spacing, tabulation, or whatever other attributes are applicable. |
| <span class="guimenuitem"><span class="accel">B</span>old</span> | <span class="keycombo"><span class="keycap">Ctrl</span>+<span class="keycap">B</span></span> | Toggles the boldness of the current text selection on or off. If some of the selection is currently bold and some is not, this command should bolden the selected text. |
| <span class="guimenuitem"><span class="accel">I</span>talic</span> | <span class="keycombo"><span class="keycap">Ctrl</span>+<span class="keycap">I</span></span> | Toggles the italicisation of the current text selection on or off. If some of the selection is currently italicised and some is not, this command should italicise the selected text. |
| <span class="guimenuitem"><span class="accel">U</span>nderline</span> | <span class="keycombo"><span class="keycap">Ctrl</span>+<span class="keycap">U</span></span> | Toggles underlining of the current text selection. If some of the selection is currently underlined and some is not, this command should underline the selected text. |
| <span class="guimenuitem"><span class="accel">C</span>ells...</span> | None | Sets the properties of the selected table cells. Open a dialog allowing the user to choose alignment, borders, shading, text style, number format, or whatever other attributes are applicable. |
| <span class="guimenuitem"><span class="accel">L</span>ist...</span> | None | Sets the properties of the selected list, or turns the selected paragraphs into a list if they are not already formatted as such. Open a dialog allowing the user to choose number or bullet style, spacing, tabulation, or whatever other attributes are applicable. |
| <span class="guimenuitem">Laye<span class="accel">r</span>...</span> | None | Sets the properties of all or selected layers of a multi-layered document. Open a dialog allowing the user to choose name, size, visibility, opacity, z-ordering, or whatever other attributes are applicable. |
| <span class="guimenuitem">P<span class="accel">a</span>ge...</span> | None | Sets the properties of all or selected pages of the document. Open a dialog allowing the user to choose paper size, orientation, columns, margins, or whatever other attributes are applicable. |
{tablestyle="border: solid 1px;" summary="Format menu items" tbodyvalign="top" colsep="0,1" thstyle="text-align: left;" tdstyle="text-align: left;vertical-align: top;"}
{{< /table >}}

## 4.4.6. Bookmarks {#menu-standard-bookmarks}

Provide a <span class="guimenu">Bookmarks</span> menu in any application that allows the user to browse files and folders, help documents, web pages or any other large information space.

{{< admonition type="note" title=`Icons` >}}
Show icons for bookmark entries on the Bookmarks menu that indicate the type of the bookmark, even if the user has globally turned off icons for other menu items on the desktop.
{{< /admonition >}}

{{< figure id="generic-bookmarks-menu" label="Figure 4-15" title=`A generic Bookmarks menu` >}}
![A generic Bookmarks menu](images/menus-bookmarks.png)
{width="190"}
{{< /figure >}}

{{< table label="Table 4-14" title=`Bookmark menu items` >}}
| Label | Shortcut | Description |
|---|---|---|
| <span class="guimenuitem"><span class="accel">A</span>dd Bookmark</span> | <span class="keycombo"><span class="keycap">Ctrl</span>+<span class="keycap">D</span></span> | Adds a bookmark for the current document to the default bookmark list. Do not pop up a dialog asking for a title or location for the bookmark, instead choose sensible defaults (such as the document's title or filename as the bookmark name) and allow the user to change them later using the <span class="guimenuitem">Edit Bookmarks</span> feature. |
| <span class="guimenuitem"><span class="accel">E</span>dit Bookmarks</span> | <span class="keycombo"><span class="keycap">Ctrl</span>+<span class="keycap">B</span></span> | Allows the user to edit the application's bookmark list. Open a window in which the user can arrange bookmarks into a hierarchy, move, copy, and delete bookmarks, and change their properties. |
| *Bookmark List* | None | The user's current list of bookmarks for the application. |
{tablestyle="border: solid 1px;" summary="Bookmark menu items" tbodyvalign="top" colsep="0,1" thstyle="text-align: left;" tdstyle="text-align: left;vertical-align: top;"}
{{< /table >}}

## 4.4.7. Go {#menu-standard-go}

A <span class="guimenu">Go</span> menu provides commands for quickly navigating around a document or collection of documents, or an information space such as a directory structure or the web.

The contents of the menu will vary depending on the type of application. Different standard menus are presented here for browser-based and document-based applications , but your application may require a combination of both.

{{< figure id="generic-browser-go-menu" label="Figure 4-16" title=`A generic Go menu for a browser application` >}}
![A generic Go menu for a browser application](images/menus-go-browser.png)
{width="178"}
{{< /figure >}}

{{< table label="Table 4-15" title=`Go menu items for a browser application` >}}
| Label | Shortcut | Description |
|---|---|---|
| <span class="guimenuitem"><span class="accel">B</span>ack</span> | <span class="keycombo"><span class="keycap">Alt</span>+<span class="keycap">Left</span></span> | Navigates to the previous document in the browser's history list. |
| <span class="guimenuitem"><span class="accel">F</span>orward</span> | <span class="keycombo"><span class="keycap">Alt</span>+<span class="keycap">Right</span></span> | Navigates to the next document in the browser's history list. |
| <span class="guimenuitem"><span class="accel">U</span>p</span> | <span class="keycombo"><span class="keycap">Alt</span>+<span class="keycap">Up</span></span> | Navigates to the current document's (or folder's) parent document (or folder). For a document browser, such as an online help viewer, this usually means navigating to the enclosing sub-section, section, chapter or contents page. |
| <span class="guimenuitem"><span class="accel">H</span>ome</span> | <span class="keycombo"><span class="keycap">Alt</span>+<span class="keycap">Home</span></span> | Navigates to a starting page defined by the user or the application. |
| <span class="guimenuitem"><span class="accel">L</span>ocation...</span> | <span class="keycombo"><span class="keycap">Ctrl</span>+<span class="keycap">L</span></span> | Navigates to a user-specified URI. Open a dialog into which the user can type a suitable URI, or select one from a list where applicable (for example, a file selection dialog for applications that can handle file:// URIs). |
{tablestyle="border: solid 1px;" summary="Go menu items for a browser application" tbodyvalign="top" colsep="0,1" thstyle="text-align: left;" tdstyle="text-align: left;vertical-align: top;"}
{{< /table >}}

{{< figure id="generic-document-go-menu" label="Figure 4-17" title=`A generic Go menu for document-based applications` >}}
![A generic Go menu for document-based applications](images/menus-go-document.png)
{width="206"}
{{< /figure >}}

{{< table label="Table 4-16" title=`Go menu items for a document-based application` >}}
| Label | Shortcut | Description |
|---|---|---|
| <span class="guimenuitem"><span class="accel">P</span>revious Page</span> | <span class="keycap">PageUp</span> | Navigates to the previous page in the document. |
| <span class="guimenuitem"><span class="accel">N</span>ext Page</span> | <span class="keycap">PageDown</span> | Navigates to the next page in the document. |
| <span class="guimenuitem"><span class="accel">G</span>o to Page...</span> | None | Navigates to a user-specified page number. Open a dialog into which the user can type a page number. Text-based applications may also include a <span class="guimenuitem">Go to Line...</span> menu item, which allows the user to jump to a specified line number. |
| <span class="guimenuitem"><span class="accel">F</span>irst Page</span> | <span class="keycombo"><span class="keycap">Ctrl</span>+<span class="keycap">Home</span></span> | Navigates to the first page in the document. |
| <span class="guimenuitem"><span class="accel">L</span>ast Page</span> | <span class="keycombo"><span class="keycap">Ctrl</span>+<span class="keycap">End</span></span> | Navigates to the last page in the document. |
{tablestyle="border: solid 1px;" summary="Go menu items for a document-based application" tbodyvalign="top" colsep="0,1" thstyle="text-align: left;" tdstyle="text-align: left;vertical-align: top;"}
{{< /table >}}

## 4.4.8. Windows {#application-windows-menu}

The Windows menu contains commands that apply to all of the application's open windows. Only use a Windows menu in [multiple document interface](windows-primary.html#mdi) (MDI) applications.

{{< admonition type="note" title=`MDI Applications` >}}
The use of MDI is discouraged, as they have a number of inherent usability problems.
{{< /admonition >}}

You may also label this menu <span class="guimenu"><span class="accel">D</span>ocuments</span>, <span class="guimenu"><span class="accel">B</span>uffers</span>, or similar according to the type of document handled by your application.

The last items on this menu are a numbered list of the application's primary windows, for example <span class="guimenuitem"><span class="accel">1</span>shoppinglist.abw</span>. Selecting one of these items raises the corresponding window.

{{< figure id="generic-windows-menu" label="Figure 4-18" title=`A generic Windows menu` >}}
![A generic Windows menu](images/menus-windows.png)
{width="151"}
{{< /figure >}}

{{< table label="Table 4-17" title=`Windows menu items` >}}
<table style="border: solid 1px;" summary="Windows menu items">
<thead><tr>
<th class="td-colsep" style="text-align: left;">Label</th>
<th class="td-colsep" style="text-align: left;">Shortcut</th>
<th style="text-align: left;">Description</th>
</tr></thead>
<tbody valign="top">
<tr>
<td class="td-colsep" style="text-align: left;vertical-align: top;"><span class="guimenuitem"><span class="accel">S</span>ave All</span></td>
<td class="td-colsep" style="text-align: left;vertical-align: top;">None</td>
<td style="text-align: left;vertical-align: top;">Saves all open documents.  If any documents have no current filename, prompt for a filename for each one in turn using the standard Save dialog.</td>
</tr>
<tr class="tr-shade">
<td class="td-colsep" style="text-align: left;vertical-align: top;"><span class="guimenuitem"><span class="accel">C</span>lose All</span></td>
<td class="td-colsep" style="text-align: left;vertical-align: top;">None</td>
<td style="text-align: left;vertical-align: top;">Closes all open documents.  If there are any unsaved changes in any documents, post a <a class="link" href="windows-alert.html#alerts-confirmation" title="Confirmation Alerts">confirmation alert</a> for each one in turn.</td>
</tr>
<tr>
<td class="td-colsep" style="text-align: left;vertical-align: top;">
<span class="guimenuitem"><span class="accel">1</span>. <span class="replaceable">first open window title</span></span>
<p class="para block"><span class="guimenuitem"><span class="accel">2</span>. <span class="replaceable">second open window title</span></span></p>
<p class="para block">etc.</p>
</td>
<td class="td-colsep" style="text-align: left;vertical-align: top;">None</td>
<td style="text-align: left;vertical-align: top;">Raises the corresponding window to the top of the window stack.</td>
</tr>
</tbody>
</table>
{{< /table >}}

## 4.4.9. Help {#menu-standard-help}

The <span class="guimenu">Help</span> menu provides access to all online documentation for your application. This includes both the user guide, and the <span class="guimenuitem">About</span> window which includes a brief description of your application's functionality.

{{< figure id="generic-help-menu" label="Figure 4-19" title=`A generic Help menu` >}}
![A generic Help menu](images/menus-help.png)
{width="118"}
{{< /figure >}}

{{< table label="Table 4-18" title=`Help menu items` >}}
| Label | Shortcut | Description |
|---|---|---|
| <span class="guimenuitem"><span class="accel">C</span>ontents</span> | <span class="keycap">F1</span> | Opens the default help browser on the contents page for the application. |
| <span class="guimenuitem"><span class="accel">A</span>bout</span> | None | Opens the About dialog for the application. Use the standard dialog provided by the GNOME libraries, which contains the name and version number of the application, a short description of the application's functionality, author contact details, copyright message and a pointer to the licence under which the application is made available. |
{tablestyle="border: solid 1px;" summary="Help menu items" tbodyvalign="top" colsep="0,1" thstyle="text-align: left;" tdstyle="text-align: left;vertical-align: top;"}
{{< /table >}}
