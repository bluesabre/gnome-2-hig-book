---
title: "Forgive the User"
description: "Let users quickly undo their actions, and ask for confirmation only before actions that are dangerous and cannot be undone."
url: "/principles-forgiveness.html"
division: "sect1"
heading: "Forgive the User"
headingClass: "sect1 title"
anchor: "principles-forgiveness"
---
We all make mistakes. Whether we're exploring and learning how to use the system, or we're experts who just hit the wrong key, we are only human. Your application should therefore allow users to quickly undo the results of their actions.

If an action is very dangerous, and there is no way to undo the result, warn the user and ask for confirmation. Only do this in extreme cases, though; if frequently faced with such confirmation messages, users begin to ignore them, making them worse than useless.

In all cases, the user's work is sacrosanct. Nothing your application does should lose or destroy user's work without explicit user action. Among other techniques, this can be achieved by auto-saving backups of documents, and allowing multiple levels of undo.
