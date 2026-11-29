---
system: figma
category: design-systems
topic: plugin-api-variables
content_type: implementation
status: latest
version_label: "Figma Plugin API docs, 2026-11-29"
retrieved: 2026-11-29
source_url: https://developers.figma.com/docs/plugins/working-with-variables/
license: public documentation, no open license (tier 2)
tags: [figma, plugin-api, variables]
---

# Figma Plugin API: variables

Notes from [Working with variables](https://developers.figma.com/docs/plugins/working-with-variables/) and the [Variable](https://developers.figma.com/docs/plugins/api/Variable/) reference (2026-11-29). This is the API `use_figma` runs, so it is what an agent can do to variables through Figma's MCP server. API names are facts; the prose is a synthesis.

## Reading

- `figma.variables.getLocalVariableCollectionsAsync()` and `getLocalVariablesAsync(type?)` list what the file has; `getVariableByIdAsync`, `getVariableCollectionByIdAsync` fetch one.
- There is no lookup by name. To update instead of duplicating, list the collection's variables and match on `name`.

## Creating

- `createVariableCollection(name)`: the collection is named directly, so no renaming step.
- Modes: a new collection has one mode; `renameMode(modeId, name)` names it, `addMode(name)` adds more and returns the new mode's ID. `defaultModeId` is the first.
- `createVariable(name, collection, type)` with type `COLOR`, `FLOAT`, `STRING`, or `BOOLEAN`. Slashes in the name make groups (`brand/primary`).
- `variable.setValueForMode(modeId, value)`: colors are `{r, g, b}` (and `a`) from 0 to 1; numbers are plain.
- **Links between variables:** `figma.variables.createVariableAlias(variable)` (or `createVariableAliasByIdAsync(id)`) returns an alias value to pass to `setValueForMode`. It works across collections by the variable itself, not by collection name.
- Extended collections (themes that inherit a parent collection) are Enterprise only.

## Properties on a variable

- `name`, `description` (read and write), `hiddenFromPublishing`.
- `scopes`: which fields' variable pickers show it (for example only fills, or only corner radius). Values are on the VariableScope page.
- `codeSyntax` with `setVariableCodeSyntax(platform, value)` for `WEB`, `ANDROID`, and `iOS`: the name shown for the variable in code, such as a CSS custom property.
- `remove()` deletes it.
- `setPluginData` and `setSharedPluginData(namespace, key, value)` store text on a variable. A shared namespace could mark the variables a tool created, so it never changes or deletes anyone else's. Whether data set through `use_figma` persists is to be checked.

## Binding variables to the canvas

- `node.setBoundVariable(field, variable)` binds a simple field (width, height, corner radius, gaps, padding, and others); `null` unbinds.
- Fills and strokes: `figma.variables.setBoundVariableForPaint(paint, 'color', variable)` returns a paint to assign. Effects and layout grids have similar helpers.
- **Typography:** a text node, part of one, or a text style can bind `fontFamily` and `fontStyle` (string variables; the style must exist for that font), `fontWeight`, `lineHeight`, `letterSpacing`, `paragraphSpacing`, and `paragraphIndent` (numbers). So a text style can be built from a type role's variables.
