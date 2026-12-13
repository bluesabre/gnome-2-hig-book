---
title: "Kinds of Icons"
description: "Sizes, perspective and light source for each kind of GNOME icon: object and document, application, toolbar and menu icons."
url: "/icons-types.html"
division: "sect1"
heading: "Kinds of Icons"
headingClass: "sect1 title"
anchor: "icons-types"
---
{{< table id="icon_specifications" label="Table 9-2" title=`Specifications for different kinds of icons used within GNOME` >}}
<table class="table-pgwide" style="border: solid 1px;" summary="Specifications for different kinds of icons used within GNOME">
<thead><tr>
<th class="td-colsep" style="text-align: center;">Icon Type</th>
<th class="td-colsep" style="text-align: center;">Sizes (pixels)</th>
<th class="td-colsep" style="text-align: center;">Perspective</th>
<th style="text-align: center;">Light Source</th>
<th style="text-align: center;">Examples</th>
</tr></thead>
<tbody>
<tr>
<td class="td-colsep td-rowsep" style="text-align: center;">Object / Document Icons</td>
<td class="td-colsep td-rowsep" style="text-align: center;">24x24, 48x48*, 96x96</td>
<td class="td-colsep td-rowsep" style="text-align: center;">Table</td>
<td class="td-rowsep" style="text-align: center;">Upper Left</td>
<td class="td-rowsep" style="text-align: center;">
<div class="mediaobject"><img src="images/icons-objects.png" alt="Example object and document icons"/></div>
</td>
</tr>
<tr class="tr-shade">
<td class="td-colsep td-rowsep" style="text-align: center;">Application Icons</td>
<td class="td-colsep td-rowsep" style="text-align: center;">24x24, 48x48*</td>
<td class="td-colsep td-rowsep" style="text-align: center;">Table</td>
<td class="td-rowsep" style="text-align: center;">Upper Left</td>
<td class="td-rowsep" style="text-align: center;">
<div class="mediaobject"><img src="images/icons-applications.png" alt="Example application icons"/></div>
</td>
</tr>
<tr>
<td class="td-colsep td-rowsep" style="text-align: center;">Toolbar Icons</td>
<td class="td-colsep td-rowsep" style="text-align: center;">24x24*, 48x48</td>
<td class="td-colsep td-rowsep" style="text-align: center;">Shelf</td>
<td class="td-rowsep" style="text-align: center;">Overhead</td>
<td class="td-rowsep" style="text-align: center;">
<div class="mediaobject"><img src="images/icons-toolbar.png" alt="Example toolbar icons"/></div>
</td>
</tr>
<tr class="tr-shade">
<td class="td-colsep" style="text-align: center;">Menu Icons</td>
<td class="td-colsep" style="text-align: center;">16x16</td>
<td class="td-colsep" style="text-align: center;">Shelf</td>
<td style="text-align: center;">Overhead</td>
<td style="text-align: center;">
<div class="mediaobject"><img src="images/icons-menu.png" alt="Example menu icons"/></div>
</td>
</tr>
</tbody>
</table>
{{< /table >}}

(\* denotes the primary size for this kind of icon)

{{< autotoc node="icons-types" >}}

## 9.2.1. Document Icons {#document_icons}

If possible, document icons should convey the type of the file using a physical object. For example a good icon for MPEG video would be a movie reel. Failing the existence of an appropriate object, when a document type corresponds to a specific application, another option is to use a piece of paper with the corresponding application's icon overlayed it as the document icon. This may be appropriate for a document type such as an application's settings files.

- Do *not* display a piece of paper behind a document icon unless the document type has a use correspondence with physical paper (or a suitable object was not found and you are using the application icon). For example, the final state of most word processing documents is a piece of paper, so it is appropriate to use a piece of paper in the icon. On the other hand, a movie on the computer has little association with a piece of paper, so a piece of paper behind the movie reel primarily introduces [visual noise](icons-design.html#icon_problems_extraneous_information). The use of a piece of paper in most or all document types creates an additional problem: it is harder to scan large numbers of icons because they do not possess [distinct outlines](icons-design.html#icon_design_silhouettes). A useful technique for creating a subtle difference between document types with similar roles (for example, between "JPEG", "PNG", "GIF", etc) is to use different colours. Expert users who need to make this distinction frequently will become accustomed to these differences.
- Do *not* include a file extension in the icon. The document icon's job is not to convey such precise information but to allow for rapid visual distinction between documents. Additionally, this text will not be displayed in the user's preferred font and size. Because many document types are associated with multiple file extensions, a file extension embedded in the icon will also frequently be wrong. In a context where the file extension is actually useful, the application should composite the information onto the icon at runtime (thereby using the correct font and size, as well as getting the extension right).
- Do *not* customize document icons to a particular Nautilus theme. Document icons are likely to be used in conjunction with a variety of different icon themes, and should work well with all of them.

## 9.2.2. Application Icons {#application_icons}

Application's that handle documents should reflect the kind of document they handle in the icon. If an application's predominant purpose is to edit a particular kind of document, it should use this document's icon as its icon.

## 9.2.3. Toolbar Icons {#toolbar_icons}

The idea of a toolbar as a shelf filled with tools should be reflected in toolbar icons. Toolbar icons should have the perspective of being viewed head on, as if they were actually sitting on a shelf at eye-level. Some design guides refer to this perspective as "flush".

- Ensure that toolbar icons which will be used together are easy to visually distinguish. Try to [make the icons' silhouettes distinct](icons-design.html#icon_design_silhouettes) from one another.

- While most user's will view toolbar icons at 24x24 pixels, it is important to include a "large print" set of icons at 48x48 pixels for accesibility reasons.

- Often, you will not have to design any toolbar icons yourself as GTK provides a wide variety of stock icons. You should use these whenever representing one of their intended items. This establishes consistent language across applications, and makes it easier for users to search for items on the toolbar. Do not use stock toolbar icons for anything other than their intended purpose, however, as this will make your application inconsistent with others, and could easily confuse your users.

  To browse the available stock icons, install the development packages for GTK version 2.x and run <span class="command">gtk-demo</span>. Double click on <span class="guimenuitem">Stock Item and Icon Browser</span> to activate the stock icon browser. Note that icons vary in available resolution, so the images presented in the icon browser should not be taken as indicative of the maximuum quality of an image. To view the images in PNG format, look in the GTK 2 source code under <span class="filename">gtk/stock-icons</span>.

## 9.2.4. Menu Icons {#menu_icons}

Principles of toolbar icon design should be followed with menu icons, just at a smaller size. Where a corresponding toolbar icon exists, a menu icon should mirror its design.
