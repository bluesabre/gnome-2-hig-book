---
title: "Assistants"
description: "Assistants guide users through a complex operation one step at a time: introductory, content and last pages."
url: "/windows-assistant.html"
division: "sect1"
heading: "Assistants"
headingClass: "sect1 title"
anchor: "windows-assistant"
---
An assistant is a secondary window that guides the user through an operation by breaking it into sequential steps. Assistants are useful for making complex operations less intimidating, as they restrict the information visible to the user at any given moment.

Because assistants provide a relatively small number of controls on the screen at any given time, they have sufficient space for inline documentation. Therefore, do not include a <span class="guibutton">Help</span> button in an assistant window. If you cannot make an operation sufficiently clear in an assistant without resorting to a <span class="guibutton">Help</span> button, you need to simplify it further.

Assistants do have major downsides. After using an assistant it is often hard to figure out where the individual settings aggregated into the assistant are stored. Often people will resort to re-running the assistant, re-entering many settings that they don't want to change.

{{< admonition type="warning" >}}
Assistants are often used in situations where a better solution would be to simplify, or even better automate, the process. Before using an assistant to step people through a complex operation, consider if the operation can be fundamentally simplified so an assistant is unnecessary.
{{< /admonition >}}

{{< formalpara title=`Window Commands:` >}}
Close, Minimize/Unminimize, Roll-up/Unroll
{{< /formalpara >}}

{{< autotoc node="windows-assistant" >}}

## 3.7.1. Introductory Page {#assistant-first-page}

The first page provides the user with the "big picture". Place the title of the assistant in the window's title bar and the assistant's title area, along with an optional picture. Beneath this, state the goal of the assistant, and, if it is not obvious, where the user can find the information the assistant will be asking for.

{{< formalpara title=`Title Format:` >}}
<span class="replaceable">Assistant Title</span>
{{< /formalpara >}}

{{< formalpara title=`Buttons:` >}}
<span class="guibutton">Cancel</span>, <span class="guibutton">Forward</span>
{{< /formalpara >}}

{{< figure label="Figure 3-25" title=`Example of the first page of an assistant` >}}
![Example of the first page of an assistant](images/windows-assistant-first-page.png)
{width="502"}
{{< /figure >}}

## 3.7.2. Content Pages {#assistant-middle-page}

Content pages contain the actual settings of the assistant. Summarize the type of setting present on each content page in its title area. For example, <span class="guilabel">Mail Server</span>.

{{< formalpara title=`Title Format:` >}}
<span class="replaceable">Assistant Title</span> - (<span class="replaceable">Current Page </span> of <span class="replaceable">Total Pages</span>)
{{< /formalpara >}}

{{< formalpara title=`Buttons:` >}}
<span class="guibutton">Cancel</span>, <span class="guibutton">Back</span>, <span class="guibutton">Forward</span>
{{< /formalpara >}}

## 3.7.3. Last Page {#assistant-last-page}

The last page should summarize the settings that will be changed by the assistant, and how the user can modify them later.

{{< formalpara title=`Title Format:` >}}
Finish <span class="replaceable">Assistant Title</span>
{{< /formalpara >}}

{{< formalpara title=`Buttons:` >}}
<span class="guibutton">Cancel</span>, <span class="guibutton">Back</span>, <span class="guibutton">Finish</span>
{{< /formalpara >}}
