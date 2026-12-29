# Roamcard Location Studio

A self-contained, no-dependency web app for making Myst-style point-and-click adventure games. Each image is a **card/location**, and exits connect the cards into a graph.

## Open it

Open **index.html** in a modern browser. The sample project, **The Island of Echoes**, is embedded in the file; no install or external assets are required. You can also serve this folder with any static web server.

## Build a game

1. Select a location in the **Cards** list or on the graph.
2. In **Card inspector**, choose **Rectangular image**, **180° panorama**, or **360° panorama**.
3. Use **Choose image…** to upload a JPG, PNG, SVG, or other browser-supported image. Uploaded images are embedded in the project.
4. Choose **Add travel hotspot** for a card transition, or **Add event hotspot** for an event trigger. Select a hotspot row to edit its label, action, event name, or destination. Drag its marker in the preview to position it.
5. Use **Link locations** to connect two graph cards without adding a hotspot manually. Drag cards to arrange the graph; the connections follow.
6. Choose **Play game**, or double-click a graph card to open that location directly in the simulation. Drag hotspot markers to adjust them; a click without dragging travels or triggers the hotspot. Travel hotspots change cards, while event hotspots show a message, sound, and glow without creating a graph transition. Hover or focus a hotspot to see its label; ready hotspots use a pointer cursor, event hotspots a crosshair, and locked hotspots a not-allowed cursor. Locked choices flash and play a low tone, while successful events show a Success message, glow, and rising tone. For panoramas, drag the image to look around: **180°** pans within the image and **360° panorama** wraps around; hotspot markers move with the panorama.

## Inventory and conditional logic

Open a hotspot row in the inspector and expand **Inventory & conditional logic**. Use **Give item on trigger** and **Set flag on trigger** for events, and optionally require an inventory item or flag on travel/event hotspots. In Play, collected items appear in the inventory bar; select an item and then click a hotspot to satisfy its item requirement. Enable **Consume required item** for one-use puzzle items. **Reset game** clears the inventory and flags. The sample includes a Brass key puzzle: collect the key at Arrival, select it in Play, and use it on the stone path. Inventory and flags are saved with the project.

## Background cards

In the inspector's **Background cards** section, choose **New background** to create a shared master card, or choose an existing background from the picker to assign it to the selected location. **Choose background image…** updates the shared artwork for every location using that background. Transparent PNG/SVG overlays appear behind hotspots in Play. Background cards and their assignments are included in Save, Export, and Import.

## Trigger images



For an **event hotspot**, choose **Attach image…** in its inspector row to embed an image with that trigger. Set **Image width** as a percentage, or drag the corner handle in the simulation to resize it. The app preserves the image's aspect ratio, and the attachment moves with its hotspot. Trigger images are included in Save, Export, and Import like the other project assets.

## Scene audio and video



In the inspector, choose **Add audio…** or **Add video…** to embed a browser-supported audio or video file for the selected location. In Play/simulation, use **Audio on/off** and **Play video/Pause video** to control playback. Media stops when you return to the graph and changes with the location. The project JSON includes the media data.

## Save and share

- **Save** stores the project in this browser's local storage.
- **Export** downloads a JSON project, including the embedded images, scene media, and hotspot graph.
- **Import** loads an exported JSON project.
- **Next card** in Play is a quick way to visit every sample location.

## Files

- `index.html` — the finished, self-contained app to open
- `app.js` — readable source copy of the app script embedded in `index.html`
- `README.md` — this guide

The sample includes rectangular Arrival and Still Lake cards, a 180° Stone Circle, and a draggable 360° Observatory panorama.
