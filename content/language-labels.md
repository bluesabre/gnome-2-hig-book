---
title: "Labels"
description: "How to write clear, consistent and concise labels for controls, tooltips and menus."
url: "/language-labels.html"
division: "sect1"
heading: "Labels"
headingClass: "sect1 title"
anchor: "language-labels"
---
{{< autotoc node="language-labels" >}}

## 11.1.1. Controls {#language-controls}

Clear, consistent and concise labelling of controls helps users to work out the purpose of a window or dialog they have never seen before. To a visually-impaired user, clear labels are even more important. A user who relies on a screenreader has no assistance from icons, layout, or spacing to work out what the controls do, so clear labelling is essential.

{{< list kind="ul" title=`Guidelines` >}}
- Keep labels short. This:

  - Reduces the expansion of text when translated, and thus minimizes the effort required to localize the UI. Translated English text can expand up to 30% in some languages.
  - Facilitates the use of translation engines.
  - Improves speed of comprehension for the user.

  Do not shorten your labels to the point of losing meaning, however. A three-word label that provides clear information is better than a one-word label that is ambiguous or vague. Try to find the fewest possible words to satisfactorily convey the meaning of your label.

- Do not include text in windows that describes *how* to use the interface, for example <span class="guilabel">You can install a new theme by dropping it here</span>. As well as adding visual clutter, descriptive labels can also conflict with information provided in documentation.

- Use standard terms. You can find a list of standard user interface terms in the [GNOME Documentation Style Guide, Recommended Terminology](http://developer.gnome.org/documents/style-guide/wordlist.html)..

- Apply standard capitalization rules. See [Section 8.3.2 ― Capitalization](design-text-labels.html#layout-capitalization) for guidelines about capitalization of user interface labels
{{< /list >}}

## 11.1.2. Tooltips {#tooltips}

{{< autotoc node="language-labels#tooltips" >}}

### 11.1.2.1. Toolbar Tooltips {#toolbar-tooltips}

A toolbar tooltip is the short description of a toolbar control's functionality that the user sees when they mouse over it.

{{< list kind="ul" title=`Guidelines` >}}
- Concisely state the purpose of the control. The tooltip should be more descriptive than the corresponding menu item name, if there is one, but not verbose. For example, <span class="guilabel">Undo last action</span> for the <span class="guibutton">Undo</span> button.
- Use sentence capitalization rules. See [Section 8.3.2 ― Capitalization](design-text-labels.html#layout-capitalization).
{{< /list >}}

### 11.1.2.2. Application Tooltips {#application-tooltips}

An application tooltip is the short description of your application that the user sees when they mouse over the launcher or menu item for your application. It is stored in the <span class="structfield">comment</span> field of your application's <span class="filename">desktop</span> file. See [Section 2.1.2 ― Menu Item Tooltips](desktop-application-menu.html#menu-item-tooltips)

{{< list kind="ul" title=`Guidelines` >}}
- Create short tooltips. Aim to accurately communicate the functionality of an element with the fewest words possible.
- Use sentence capitalization rules. See [Section 8.3.2 ― Capitalization](design-text-labels.html#layout-capitalization).
- Use standard punctuation rules, with the exception that you do not use a period to end the tooltip.
{{< /list >}}

## 11.1.3. Menus {#menus}

{{< list kind="ul" title=`Guidelines` >}}
- Use the recommended standard labels for menu items and titles, where they exist. Do not use synonyms such as <span class="guimenuitem">Exit</span> instead of <span class="guimenuitem">Quit</span>. See [Section 4.4 ― Standard Menus](menus-standard.html) for a list and descriptions of standard menu items and titles.
- Use header capitalization rules for all menu items and titles. See [Section 8.3.2 ― Capitalization](design-text-labels.html#layout-capitalization) for more information.
{{< /list >}}
