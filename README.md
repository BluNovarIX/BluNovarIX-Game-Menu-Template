# BluNovarIX Game Menu Template

A mobile-first, reusable pop-out menu shell for browser management and simulation games.

## Included
- Compact icon dock and small top settings panel.
- Boxed pop-out menus, matching the settings panel style.
- Starter placeholder menus for Stations, Vehicles, Missions and Staff. These are examples, not mandatory game systems.
- Menu editor: rename menus/options, change icons and descriptions, add or remove menus/options, and reorder menus.
- Import/export menu configuration as JSON.
- Dark/light appearance and locally saved menu configuration.
- Custom browser event emitted when an option is selected.

## Use in another game
Copy `index.html`, `style.css` and `app.js` into the game, then edit the starter configuration at the top of `app.js`. Remove placeholder groups that do not apply and add the game's own sections/options. The editor can also do this at runtime; export the JSON configuration to reuse it.

Listen for selected options:
```js
window.addEventListener("game-menu:action", event => {
  const { menuId, optionId, menuLabel, optionLabel } = event.detail;
  // Connect this option to the actual game screen or action.
});
```

The menu is only the interface layer. It does not implement station purchasing, vehicle management, missions, etc.; connect each event to the relevant game systems.

## Deployment
Enable GitHub Pages for the repository using the main branch and root folder. Open the published Pages URL on mobile.

## Notes
The demo admin menu is for development/testing only. It is not secure authentication or a production admin permission system. Protect real admin functions in the game's own backend.
