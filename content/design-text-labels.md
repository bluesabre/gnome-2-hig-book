---
title: "Text Labels"
description: "How to position, space, align and capitalize text labels, so they are clear to everyone, including users of screen readers."
url: "/design-text-labels.html"
division: "sect1"
heading: "Text Labels"
headingClass: "sect1 title"
anchor: "design-text-labels"
---
To a user with normal vision, textual output provides the majority of the information and feedback in most applications. To a visually-impaired user who may not be able to see or understand any additional graphical output, clear textual output is critical. You must therefore choose and position text carefully on the screen, and leave the choice of fonts and sizes to the user, to ensure that all users are able to use your application effectively.

{{< autotoc node="design-text-labels" >}}

## 8.3.1. Spacing and Alignment {#layout-label-position}

Use spacing and alignment of text uniformly throughout your application. A basic rule of thumb is to put space between user interface components in increments of 6 pixels, going up as the relationship between related elements becomes more distant.

{{< table id="label-placement-example" label="Table 8-2" title=`Alignment and spacing for different Text elements` >}}
<table style="border: solid 1px;" summary="Alignment and spacing for different Text elements">
<thead><tr>
<th class="td-colsep" style="text-align: left;">Element</th>
<th class="td-colsep" style="text-align: left;">Placement</th>
<th style="text-align: left;">Example</th>
</tr></thead>
<tbody>
<tr>
<td class="td-colsep" style="text-align: left;">Large Icons (file browser)</td>
<td class="td-colsep" style="text-align: left;">Horizontally centered with and (6 pixels, if specification necessary)below large icon</td>
<td style="text-align: center;vertical-align: middle;">
<div class="mediaobject"><img src="images/visdes-large-icon-label.png" alt="Label centered below a large icon"/></div>
</td>
</tr>
<tr class="tr-shade">
<td class="td-colsep" style="text-align: left;">Small icons (toolbar)</td>
<td class="td-colsep" style="text-align: left;">Vertically centered with and (6 pixels, if specification necessary) to the right of small icons</td>
<td style="text-align: center;vertical-align: middle;">
<div class="mediaobject"><img src="images/visdes-small-icon-label.png" alt="Label to the right of a small toolbar icon"/></div>
</td>
</tr>
<tr>
<td class="td-colsep" style="text-align: left;">List control label</td>
<td class="td-colsep" style="text-align: left;">6 pixels above and horizontally left aligned with list control or 12 pixels to the left of and horizontally top aligned with list control</td>
<td style="text-align: center;vertical-align: middle;">
<div class="mediaobject"><img src="images/visdes-list-label.png" alt="Label above a list control"/></div>
</td>
</tr>
<tr class="tr-shade">
<td class="td-colsep" style="text-align: left;">Radio button and check box labels</td>
<td class="td-colsep" style="text-align: left;">6 pixels to the right of and vertically center aligned with radio button</td>
<td style="text-align: center;vertical-align: middle;">
<div class="mediaobject"><img src="images/visdes-radiobutton-label.png" alt="Labels to the right of radio buttons and check boxes"/></div>
</td>
</tr>
<tr>
<td class="td-colsep" style="text-align: left;">Text field labels</td>
<td class="td-colsep" style="text-align: left;">6 pixels to the left of and vertically center aligned with textfield control</td>
<td style="text-align: center;vertical-align: middle;">
<div class="mediaobject"><img src="images/visdes-textbox-label.png" alt="Label to the left of a text field"/></div>
</td>
</tr>
<tr class="tr-shade">
<td class="td-colsep" style="text-align: left;">Button labels</td>
<td class="td-colsep" style="text-align: left;">12 pixels of padding to either side of centered text (and any accompanying graphic). If appearing in a group of buttons, longest button label sets button size, center all other button labels and accompanying graphics in same-sized buttons</td>
<td style="text-align: center;vertical-align: middle;">
<div class="mediaobject"><img src="images/visdes-button-label.png" alt="Button labels centered in same-sized buttons"/></div>
</td>
</tr>
<tr>
<td class="td-colsep" style="text-align: left;">Other component labels (e.g., spin boxes, text fields </td>
<td class="td-colsep" style="text-align: left;">12 pixels between the longest text label and its associated component, all other text labels in component grouping left aligned with the longest label. All labels vertically center aligned with associated components</td>
<td style="text-align: center;vertical-align: middle;">
<div class="mediaobject"><img src="images/visdes-other-labels.png" alt="Left-aligned labels beside spin boxes and text fields"/></div>
</td>
</tr>
</tbody>
</table>
{{< /table >}}

{{< list kind="ul" title=`Guidelines` >}}
- If the label precedes the control it is labelling, end the label with a colon. For example, <span class="guilabel">Email:</span> to label a text field into which the user should type their email address. This helps identify it as a control's label rather than an independent item of text. Some assistive technology screen review utilities may also use the presence of a colon to identify text as a control label.
- Ensure that a label with a mnemonic is associated with the control it labels.
- Left-align components and labels, unless all the labels in a group have very different lengths. If they do, right-align the labels instead, to ensure that no controls end up too far away from their corresponding labels.
- Choose label names carefully. Label objects with names that make sense when taken out of context. Users relying on screenreaders or similar assistive technologies will not always be able to immediately understand the relationship between a control and those surrounding it.
- Be consistent with label usage and semantics. For example, if you use the same label in different windows, it will help if it means the same thing in both windows. Equally, don't use labels that are spelled differently but sound the same, e.g., "Read" and "Red", as this could be confusing for users relying on screenreaders.
- Don't use the same label more than once in the same window. This makes life difficult for users relying on tools like magnifiers or screen readers, which cannot always convey surrounding context to the user.
- Do not hard-code font styles and sizes. The user should be able to adjust all sizes and typefaces.
- Do not use more than two or three different fonts and sizes in your application, and choose visually distinct rather than similar-looking fonts in one window. Too many font sizes and styles will make the interface look cluttered and unprofessional, and be harder to read. In general, always use fonts from the current theme, and specify relative rather than absolute sizes.
- Do not use graphical backdrops or "watermarks" behind text, other than those specified by the user's chosen theme. These interfere with the contrast between the text and its background. This can cause difficulty for users with visual impairments, who will therefore normally choose themes that always use plain backdrops.
{{< /list >}}

## 8.3.2. Capitalization {#layout-capitalization}

Two styles of capitalization are used in GNOME user interface elements:

<div class="block list variablelist"><dl class="variablelist">
<dt class="term dt-first">Header capitalization</dt>
<dd>
<p class="para block block-first">Capitalize all words in the element, with the following exceptions:
		</p><div class="block list itemizedlist"><ul class="itemizedlist">
<li class="li-first">
<span class="para">Articles: <span class="emphasis">a</span>, <span class="emphasis">an</span>, <span class="emphasis">the</span>.</span>
</li>
<li>
<span class="para">
		      Conjunctions: <span class="emphasis">and</span>,
		      <span class="emphasis">but</span>, <span class="emphasis">for</span>, <span class="emphasis">not</span>,
		      <span class="emphasis">so</span>, <span class="emphasis">yet</span> ... 
		    </span>
</li>
<li>
<span class="para">
		      Prepositions of three or fewer letters:
		      <span class="emphasis">at</span>, <span class="emphasis">for</span>, <span class="emphasis">by</span>,
		      <span class="emphasis">in</span>, <span class="emphasis">to</span> ... 
		    </span>
</li>
</ul></div>
</dd>
<dt class="term">Sentence capitalization</dt>
<dd>
<p class="para block block-first">
		Capitalize the first letter of the first word, and any other words
		normally capitalized in sentences, such as application names. 
	      </p>
</dd>
</dl></div>

The following table indicates the capitalization style to use for each type of user interface element.

{{< table label="Table 8-3" title=`Capitalization Style Guidelines for User Interface Elements` >}}
| Element | Style |
|---|---|
| Check box labels | Sentence |
| Command button labels | Header |
| Column heading labels | Header |
| Desktop background object labels | Header |
| Dialog messages | Sentence |
| Drop-down combination box labels | Sentence |
| Drop-down list box labels | Sentence |
| Field labels | Sentence |
| Filenames | Sentence |
| Graphic equivalent text: for example, Alt text on web pages | Sentence |
| Group box or frame labels | Header |
| Items in drop-down combination boxes, drop-down list boxes, and list boxes | Sentence |
| List box labels | Sentence |
| Menu items | Header |
| Menu items in applications | Header |
| Menu titles in applications | Header |
| Radio button labels | Sentence |
| Slider labels | Sentence |
| Spin box labels | Sentence |
| Tabbed section titles | Header |
| Text box labels | Sentence |
| Titlebar labels | Header |
| Toolbar button labels | Header |
| Tooltips | Sentence |
| Webpage titles and navigational elements | Header |
{tablestyle="border-bottom: solid 1px; border-top: solid 1px;" summary="Capitalization Style Guidelines for User Interface\n\t  Elements" thstyle="text-align: left;vertical-align: top;" tdstyle="text-align: left;vertical-align: top;"}
{{< /table >}}

{{< admonition type="note" title=`Capitalization guidelines for other languages` >}}
Languages other than English may have different rules about capitalization. For example, Swedish has no concept of Header capitalization. Contact the [GNOME Translation Project](http://developer.gnome.org/projects/gtp/contact.html) if you are in doubt about how to capitalize labels in a particular language.
{{< /admonition >}}
