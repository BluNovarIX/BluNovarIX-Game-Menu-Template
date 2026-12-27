# BluNovarIX Game Menu Template

A portable, mobile-first pop-out menu framework for browser games. The layout is based on the latest compact Emergency Dispatcher Test interface, but contains no Emergency Dispatcher gameplay or service-specific logic.

## Files
- `index.html` — reusable page shell, dock, settings and admin panel.
- `style.css` — responsive styling and sizing.
- `menu-config.js` — **the main game-specific placeholder file**. Edit this to define the menus and options for each game.
- `app.js` — menu framework, editor, settings, admin test tools and integration API.
- `tests.html` — mobile-sized functionality test page.

## Customise for any game
Edit `menu-config.js`. Each menu has an `id`, `label`, `icon`, `description` and an `options` array. Each option has an `id`, `label`, `icon` and `description`.

Replace the sample placeholders (Locations, Units, Operations and Personnel) with the sections your game actually uses. Add or remove any number of menus or options. The in-game Menu Editor also lets you rename, add, remove and reorder them, then save the configuration in the browser or export it as JSON.

When copying these files into a game, include all four runtime files: `index.html`, `style.css`, `menu-config.js`, `app.js`. You can use the same framework in any number of games. Give each game a unique `data-game-id` on its `body` element (or remove that attribute to automatically namespace by page path) so local settings and saved menu configurations do not collide when several games share a GitHub Pages domain.

## Connect the menus to game functionality
The menu framework emits a custom event when an option is selected:

```js
window.addEventListener("game-menu:action", event => {
  const { menuId, menuLabel, optionId, optionLabel } = event.detail;
  // Open the corresponding screen or run the game's own action here.
});
```

The framework also exposes a small API:

```js
GameMenu.open("locations");
GameMenu.close();
GameMenu.openSettings();
GameMenu.openAdmin();
GameMenu.getConfig();
GameMenu.setConfig(yourMenuArray);
GameMenu.emit("locations", "overview");
```

It also emits `game-menu:pause`, `game-menu:speed` and `game-menu:test-event` events. These are integration hooks only; your game decides what they do.

## Settings and admin
Settings include theme, compact/standard sizing, reduced motion, configuration export and restoring the starter placeholders. The admin panel provides a generic test-event sender, test notifications and a local activity log.

The admin panel is a development/testing interface, **not authentication or secure authorisation**. Never use its visibility as permission to perform privileged actions. Enforce real permissions in the game's own backend.

## Layout dimensions
The default compact layout follows the source game's recent geometry:
- Header: 40px desktop / 38px mobile.
- Icon dock: 46px desktop / 44px mobile, with 40px / 38px buttons.
- Dock sits at the upper-left (52px desktop / 48px mobile).
- Pop-out panels are narrow and independently scrollable; settings and admin are separate from the game menus.
- Safe-area insets and portrait/landscape layouts are supported.

## Test before integrating
Open `tests.html` from the published GitHub Pages site. It loads the template in a 390px-wide mobile frame and checks the dock, menu open, action events, settings, admin panel, editor add-menu flow, and game-specific storage namespace.

## Deploy
In GitHub, enable Pages for the main branch and root folder. The test page will be available at `/tests.html` on the published site.
