# Snow Roll Simulator

[Play on GitHub Pages](https://itspanicap.github.io/ThrowTreats/) · [Offline ZIP](https://itspanicap.github.io/ThrowTreats/downloads/offline.zip) · [Source ZIP](https://itspanicap.github.io/ThrowTreats/downloads/SnowRoll-source.zip)

Push a shovel through three snowy ice cream valleys. Roll the ice cream up, sell it in Frosty Plaza, and buy better equipment. A temporary banner identifies each area when you enter it. The game runs in a WebGL 2 browser and uses Three.js. It keeps the character rig, animated Santa hat, sound synthesis, dynamic joystick and portal support from Throw Treats.

![Snow-covered Frosty Plaza with the shovel shop, outdoor treadmill and ice cream stand](https://raw.githubusercontent.com/itspanicap/ThrowTreats/main/Frosty-Plaza.jpg)

## Play

Open **SnowRoll.html** in the source ZIP, or extract **docs/downloads/offline.zip** and open the HTML file inside. No server is needed for that file. The unbundled index.html in the source tree uses Vite.

| Control | Action |
| --- | --- |
| Drag, WASD or arrows | Walk and scoop automatically |
| Tap the field, Train or Space | Add strength. A second finger works while steering |
| SHOVELS pad or shovel button | Buy and equip shovels |
| SPEED treadmill | Buy speed. Every second level also improves strength per tap |
| Return to sell or R | Return just outside the coin zone at SELL |
| Stand on SELL for 1.15 seconds | Sell the roll. Leaving early cancels the sale |
| Map | Travel to the plaza or a previously reached area |
| Quests or Q | See the current order and claim milestone rewards |
| Escape or M | Close a menu or toggle audio, respectively |

Progress and unsold inventory use the browser's local storage under `snow-roll-simulator.v1`. The player returns to the plaza after a reload. If storage is unavailable, progress lasts for the current session. Local file storage depends on the browser and file location. There is no account, remote economy or real-money store.

## Balance

| Area | Requirement | Coins per scoop | Full roll with the matching shovel |
| --- | --- | --- | --- |
| Vanilla Valley | Open | 1 | 60 |
| Berry Bluffs | 55 strength and Candy Plow owned | 4 | 640 |
| Mint Aurora | 240 strength and Aurora Nova owned | 12 | 4,320 |

| Shovel | Rarity | Price | Capacity | Width | Push bonus |
| --- | --- | --- | --- | --- | --- |
| Rusty Scoop | Common | Free | 60 | 1.65 m | 0 |
| Candy Plow | Rare | 350 | 160 | 2.35 m | 20 |
| Aurora Nova | Secret | 5,600 | 360 | 3.10 m | 95 |

A scoop comes from four fresh surface samples. Ice cream grows back after 18 seconds or a sale. A full roll automatically replaces the cheapest scoops when a more valuable flavor becomes available. Its appearance follows the highest flavor collected. The payout uses the individual counts.

Strength and shovel power offset the resistance of deeper ice cream. The first speed upgrade costs 55 coins, within the first full roll. Before bonuses, Candy Plow costs six full vanilla rolls and Aurora Nova costs nine full strawberry rolls with Candy Plow. Orders, floating coins and quests shorten those targets. A local automated playthrough reached the last shovel in 12 sales with one speed upgrade and quest rewards. This is a tuning reference from a scripted session.

Five coin pickups with gaps under four seconds start a ten-second rush with double pickup values and a 25% speed boost. The star at Mint Summit pays 1,500 coins and respawns after 75 seconds once the player moves away. The order board cycles through all three flavors, awards bonuses automatically and keeps the other areas useful after reaching the summit.

## Design research

The first build draws on Roblox Creator Hub's documented simulator patterns. Prices, rarity names and thresholds are original balance choices. Public recommendations and examples do not provide a live ranking or a validated economy for this game.

- [Design for Roblox](https://create.roblox.com/docs/production/game-design/design-for-roblox) describes click-and-upgrade simulators and gives Bee Swarm Simulator as a genre example. Here, strength changes how easily the player pushes through ice cream.
- [Core loops](https://create.roblox.com/docs/production/game-design/core-loops) separates frequent interaction, repeated actions and long-term progression. Steering and tapping feed a scoop-and-sell loop, then unlock new routes.
- [Onboarding](https://create.roblox.com/docs/production/game-design/onboarding) recommends reaching the core activity quickly. The starter shovel works immediately and the plaza arrows point into the first area.
- [Quest design](https://create.roblox.com/docs/production/game-design/introduction-to-quest-design) illustrates objectives and rewards with examples including Pet Simulator X. This game pairs a rotating order with one-time milestones.
- [Balance virtual economies](https://create.roblox.com/docs/production/game-design/balance-virtual-economies) and [economy events](https://create.roblox.com/docs/production/analytics/economy-events) cover currency sources and sinks. In playtests, compare time to first sale, sales per shovel, unspent coins and the share of players reaching each gate. This build sends no gameplay analytics.

## Development

Use Node.js 22.12+ or 24. Run `npm ci`, then `npm run dev`. Run `npm test` for the game rules, geometry and template regression suite.

| Command | Output |
| --- | --- |
| npm run build | Standalone web bundle in dist |
| npm run crazygames | CrazyGames build in dist/crazygames |
| npm run playgama | Playgama Bridge build in dist/playgama |
| npm run publish-build | Web build in docs and local packages in docs/downloads |

The publish-build command only builds files. The two portal builds need separate testing with the actual hosts before submission.

## Where to edit

- **src/game.js** holds prices, unlock rules, movement bounds, shop transactions, combo timers, orders and save migration.
- **src/world.js** builds the plaza, gates, pickups and deformable track. Each terrain section has its own topping pattern and scenery.
- **src/art.js** builds the signs, shovels, spinning rolls and trees. **src/winter.js** builds snow-capped chocolate walls and groups the seasonal decorations along the track.
- **src/chalet.js** builds two wooden shops and an open training station, their snowman vendors and displays, and animates the chimney smoke. **src/powder.js** handles snowdrifts, footprints, window glow and lantern light.
- **src/icons.js** selects 16 generated icons from **src/hud.webp**. **src/zones.js** draws the three flat zones with animated dashed borders.
- **src/main.js** runs the simulation, camera, input, local saves and effects. Development builds expose window.debugGame for local testing.
- **src/hud.js** and **index.html** define the English interface and menus. **src/display.js** and **src/controls.js** handle landscape touch input.
- **src/hero.js**, **src/hat.js**, **src/mesh.js** and **src/body.bin** supply the animated character and materials. The original optional asset and physics modules remain available for future work.
