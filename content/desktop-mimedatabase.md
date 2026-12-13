---
title: "Mapping Document Types to Applications"
description: "Register the document types your application can open in the MIME database, so the file manager and other applications can launch it."
url: "/desktop-mimedatabase.html"
division: "sect1"
heading: "Mapping Document Types to Applications"
headingClass: "sect1 title"
anchor: "desktop-mimedatabase"
---
The document type (MIME) database allows users to specify their preferred applications for opening different types of document. This is the mechanism by which Nautilus, Evolution and other applications decide which application to run when they encounter a document they cannot open themselves.

It is important for users to be able to double-click on documents they see on the desktop, such as files and email messages, and have them launch in their favorite application. Therefore, your GNOME application should associate itself at install-time with all the document types it can handle. Technical details on doing this can be found in the [<span class="citetitle">*GnomeVFS API reference*</span>](http://developer.gnome.org/doc/API/gnome-vfs).
