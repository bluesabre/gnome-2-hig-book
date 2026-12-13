---
title: "GConf Keys"
description: "How to write short and long descriptions for GConf keys, with examples from gnome-terminal."
url: "/gconf-keys.html"
division: "sect1"
heading: "GConf Keys"
headingClass: "sect1 title"
anchor: "gconf-keys"
---
GConf keys are required to have long and short descriptions for each key. Many keys have no interface through the application, so for someone administering the key values from another application each description field will be the only interface available to them.

{{< list kind="ul" title=`Guidelines` >}}
- Short Descriptions should be short, less than 8 words, describing the purpose of the key
- Long Description should be complete in describing the possible values of the key and the effects that those values have on the application
{{< /list >}}

{{< example label="Example 2-8" title=`Example descriptions for GConf Keys from gnome-terminal` >}}
{{< table >}}
| Key | Short Description | Long Description |
|---|---|---|
| background\_type | Background type | Type of terminal background. May be "solid" for a solid color, "image" for an image, or "transparent" for pseudo-transparency. |
| delete\_binding | Effect of the Delete key | Sets what code the delete key generates. Possible values are "ascii-del" for the ASCII DEL character, "control-h" for Control-H (AKA the ASCII BS character), "escape-sequence" for the escape sequence typically bound to backspace or delete. "escape-sequence" is normally considered the correct setting for the Delete key. |
{tablestyle="border: solid 1px;" colsep="0,1" thstyle="text-align: left;" tdstyle="text-align: left;"}
{{< /table >}}
{{< /example >}}
