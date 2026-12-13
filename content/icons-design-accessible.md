---
title: "Designing Accessible Icons"
description: "How to design high contrast and low contrast icons for GNOME's accessible themes for users with visual impairments."
url: "/icons-design-accessible.html"
division: "sect1"
heading: "Designing Accessible Icons"
headingClass: "sect1 title"
anchor: "icons-design-accessible"
---
The GNOME desktop includes accessible themes that make the desktop and the applications running on it accessible to users with a range of visual impairments. By default, these are:

- a high contrast theme
- an inverse high contrast theme
- a large print theme

The following accessible themes are also available:

- a high contrast large print theme
- an inverse high contrast large print theme
- a low contrast theme
- a low contrast,large print theme

To be considered fully accessible, all icons in your application must be replaced by a suitable alternative when one of these themes is used.

{{< admonition type="tip" title=`Low Contrast Icons` >}}
Low contrast icon themes were deprecated in GNOME 2.22. It is no longer necessary to deliver low contrast icon equivalents.
{{< /admonition >}}

{{< autotoc node="icons-design-accessible" >}}

## 9.4.1. High Contrast Icons {#icons-design-highcontrast}

High contrast icons are greatly simplified versions of an application's existing regular icons. They are drawn with two colors, black and white, and thicker borders. This style allows high contrast icons to be distinguishable when viewed by a user with a visual impairment. Below is an approximation of what well-designed high contrast icons look like when viewed by someone with a visual impairment.

{{< table label="Table 9-3" title=`Simulation of low vision user viewing high contrast icons` >}}
| Description | High Contrast Icon | Simulated Appearance |
|---|---|---|
| Book | ![Book high contrast icon](images/icons-hc-book.png) | ![Book high contrast icon as seen with low vision](images/icons-hc-book-blur.png) |
| CD-ROM | ![CD-ROM high contrast icon](images/icons-hc-cdrom.png) | ![CD-ROM high contrast icon as seen with low vision](images/icons-hc-cdrom-blur.png) |
| Copy | ![Copy high contrast icon](images/icons-hc-copy.png) | ![Copy high contrast icon as seen with low vision](images/icons-hc-copy-blur.png) |
{tablestyle="border-bottom: solid 1px; border-top: solid 1px;" summary="Simulation of low vision user viewing high contrast icons" class="table-pgwide" thstyle="text-align: center;vertical-align: top;" tdstyle="text-align: center;vertical-align: top;"}
{{< /table >}}

If a regular icon uses a simple, straightforward metaphor the corresponding high contrast icon can often use the same metaphor. In many cases the same metaphor will need to be drawn differently to create a simplified high contrast icon.

{{< figure label="Figure 9-14" title=`Simplified representation of metaphors for high contrast icons` >}}
![Simplified representation of metaphors for high contrast icons](images/icons-hc-metaphors.png)
{{< /figure >}}

High contrast icons are created in a vector drawing program. Black and white shapes are layered to create a simplified icon. The process feels like layering black and white pieces of construction paper, as if you were assembling a collage.

{{< figure label="Figure 9-15" title=`Layered technique for high contrast icons` >}}
![Layered technique for high contrast icons](images/icons-floppy-dissected.png)
{{< /figure >}}

{{< admonition type="tip" title=`Reuse existing shapes` >}}
Often shapes from existing high contrast icons can be resized and reused to more quickly build up a new icon.
{{< /admonition >}}

{{< admonition type="tip" title=`Don't forget the border\!` >}}
It is useful to design high contrast icons over a temporary background color so you don't forget to draw the external white border.
{{< /admonition >}}

## 9.4.2. Low Contrast Icons {#icons-design-lowcontrast}

{{< admonition type="tip" title=`Low Contrast Icons` first=true >}}
Low contrast icon themes were deprecated in GNOME 2.22. It is no longer necessary to deliver low contrast icon equivalents.
{{< /admonition >}}

The goal of low contrast themes is to eliminate, as much as possible, light values (e.g. a large 'V' value in HSV). To achieve this, the colors in low contrast icons are compressed toward the middle value range, i.e. dark colors are lightened and light colors are darkened.

Low contrast icons are generated from the existing regular icons by adjusting the levels in GIMP. The Input Levels are set to 100, 1.25, 200 and the Output Levels are set to 100, 160, as shown in the Levels dialog below. Large numbers of regular icons can be quickly converted to low contrast by using GIMP's scripting facilities.

{{< figure label="Figure 9-16" title=`Levels dialog in GIMP showing correct levels for generating low contrast icons` >}}
![Levels dialog in GIMP showing correct levels for generating low contrast icons](images/icons-lowcontrast-levels.png)
{{< /figure >}}
