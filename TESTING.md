# Test Nearest Aircraft · v0.3.0-beta.1

## Try the ZIP on Omarchy

Use a spare Omarchy account or a test machine without an existing Nearest Aircraft installation. The beta shares the stable plugin ID and settings. Leave an existing installation in place.

Extract the ZIP. In a terminal inside the extracted folder containing manifest.json, review the files and run the following for a fresh test account. The copy stops if the target already exists.

```bash
(
  set -eu
  id=shaggyrs6.nearest-aircraft
  base="${XDG_CONFIG_HOME:-$HOME/.config}/omarchy/plugins"
  omarchy plugin validate .
  mkdir -p "$base"
  mkdir -m 700 "$base/$id"
  cp -R *.qml UiSafe.js AircraftTypes.js nearest.py manifest.json atc_us.json radio_us.json i18n "$base/$id/"
  omarchy plugin enable "$id" --section centerBegin --index 0
  omarchy restart shell
)
```

Set a location in the popup. A nearby public landmark works. ADSB.fi receives an approximate search centre. Middle-click for range and alert settings. Hover the bar readout for a moment to see the aircraft type. The card is drawn locally and hides on click and while the panel is open. To end the trial, stop following, pause polling and run `omarchy plugin disable shaggyrs6.nearest-aircraft`. This leaves the files and settings in place.

## Worldwide

Right-click a flight and choose **Follow this aircraft**. Check that the same flight stays selected beyond your radius and that **Stop following** returns to nearby traffic. A missing position should show a wait message. Aircraft without standard ICAO addresses may lack the follow option. LiveATC suggestions are US-focused.

## US LiveATC

Try an arrival, departure or overflight. Note the suggested facility and estimated frequency, then click the listening button. Did it open a player or a directory? Could you hear a matching callsign? If the aircraft changes areas, reopen the popup and compare. Browser audio does not retune itself.

## Feedback

Reply to the person who provided the beta. Include country or general airport area, flight phase, approximate altitude, suggested facility and MHz, what opened, and what you actually heard. “No receiver”, “wrong channel” and “couldn’t confirm” are all helpful. Please omit home coordinates, personal watchlists, identifiers and audio recordings.

[London example](screenshots/00-global-follow.png) · [Choose Follow](screenshots/01-follow-flight.png) · [Miami estimate](screenshots/02-miami-approach.png) · [Nashville player](screenshots/03-nashville-player.png) · [Miami Center](screenshots/04-miami-center.png) · [Memphis coverage gap](screenshots/05-memphis-no-feed.png)

All six screenshots use synthetic aircraft in the real widget components.
