---
title: "Style"
description: "The GNOME icon style: a soft, three-dimensional look with table and shelf perspectives, lighting from the upper left, and the GNOME palette."
url: "/icons-style.html"
division: "sect1"
heading: "Style"
headingClass: "sect1 title"
anchor: "icons-style"
---
GNOME uses a soft, three-dimensional look. This style is achieved by using antialiasing, shading and highlighting techniques. The [<span class="citetitle">*Gnome Icons*</span>](http://developer.ximian.com/articles/tutorials/icons/) tutorial details how one of GNOME's leading artists creates some of these effects.

Components of an icon style can be broken down into several categories such as perspective, dimentionality, lighting effects and palette. These components play an important part in giving a group of icons a collectively distinctive look. For instance, the Java Look and Feel is recognizable by its use of a primary eight-color palette, interior highlighting and diagonal gradients. The Macintosh Aqua style is recognizable by its use of a cool palette based on blue, lighting effects mimicking reflectivity and antialiasing. The GNOME style exhibits a subdued thirty-two color palette, soft drop shadows and a mix between cartoonish and photorealistic graphics.

{{< table label="Table 9-1" title=`A globe in different icon styles` >}}
| Java Metal | MacOS/X Aqua | GNOME |
|---|---|---|
| ![Globe icon in the Java Metal style](images/icons-style-java.png) | ![Globe icon in the MacOS/X Aqua style](images/icons-style-aqua.png) | ![Globe icon in the GNOME style](images/icons-style-gnome.png) |
{tablestyle="border-bottom: solid 1px; border-top: solid 1px;" summary="A globe in different icon styles" class="table-pgwide" thstyle="text-align: center;vertical-align: top;" tdstyle="text-align: center;vertical-align: middle;"}
{{< /table >}}

{{< autotoc node="icons-style" >}}

## 9.1.1. Perspective {#icon_style_perspective}

{{< formalpara title=`Table perspective` >}}
Presents objects as if they were sitting on a table or desk in front of the user.
{{< /formalpara >}}

{{< figure label="Figure 9-1" title=`Illustration of the table perspective` >}}
![Illustration of the table perspective](images/icons-perspective-table.png)
{{< /figure >}}

{{< formalpara title=`Shelf perspective` >}}
Presents objects as if they were propped up on a shelf at eye level. Make it look like a police line-up.
{{< /formalpara >}}

{{< figure label="Figure 9-2" title=`Illustration of the shelf perspective` >}}
![Illustration of the shelf perspective](images/icons-perspective-shelf.png)
{{< /figure >}}

## 9.1.2. Lighting {#icon_style_lighting}

{{< formalpara title=`Upper left` >}}
Design as if there is lighting coming from the upper left corner, with a soft drop-shadow cast within the icon's 48x48 (original design size) borders (120 degrees, 4 pixel distance, 4 pixel blur).
{{< /formalpara >}}

{{< formalpara title=`Overhead` >}}
Design as if there is a light source placed above the "camera", casting a shadow down.
{{< /formalpara >}}

## 9.1.3. Palette {#icon_style_palette}

Icons should use colors based on the basic thirty-two color palette, darkening or lightening the colours to achieve the desired look. See [Section 8.1.1 ― Palette](design-color.html#Palette)
