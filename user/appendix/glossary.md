# Glossary

The words of this documentation, and what they mean in Zilloscope.

| Word | What it means |
|---|---|
| **API (native)** | ESPHome's link between the display and Home Assistant, encrypted with a key: entities, services, time. See [Adding the device](../home-assistant/device). |
| **Base** | the code shared by every display: the controller, the modes, the services, the card, the simulator. Each project is added to it. |
| **Card** | the `zilloscope-card` card of a Home Assistant dashboard, which shows what the display shows and drives it. See [The card](../home-assistant/card). |
| **CID** | the identifier of an E1.31 sender, the same from one start to the next; it decides between two sources of equal priority. |
| **Display** | an LED device made with Zilloscope: Megazillo, the Zillominee… An ESP32 running ESPHome drives its LEDs. |
| **Display state** | the `display_state` sensor the display publishes in Home Assistant: its mode, its effect, its time… The card computes the frames again from it. |
| **DLNA** | the standard that lets you "play to" a device of the network; the Zilloscope Cast add-on makes one player per display. See [Relay and DLNA](../streaming/relay-and-dlna). |
| **E1.31**, **sACN** | the lighting protocol that carries pixels over the network; the display receives it on UDP port 5568. See [Sending pixels](../streaming/e131). |
| **Effect** | an animation of the `effects` mode: `aurora`, `fire`, `aliens`… See [Everyday use](../start/everyday-use#effects). |
| **Fingerprint** | the code that identifies a display's configuration and the version of the code that draws it. The card compares its own with the display's: when they differ, it says so ("built from another configuration"). |
| **Live effect** | an effect that draws what the display senses, like `marbles` and Megazillo's IMU; the card follows it through the relay. See [The card](../home-assistant/card#live-effects). |
| **Mirror** | the display's drawing done again elsewhere, pixel for pixel: in the card and in the simulator page. The mirror receives the display's state, not its frames; for a live effect, the values sensed too. |
| **Mode** | what the display shows in normal times: `clock`, `weather`, `effects`, and `stream` during a stream. See [Services](../home-assistant/services#modes). |
| **Notification** | a text that goes in front of the mode, with a banner depending on its type, then hands back. See [Notifications](../home-assistant/notifications). |
| **OTA** | updating the firmware over the network, without a cable; the display shows its progress. |
| **Pixel stream** | ready-made frames sent in E1.31; the display switches to the `stream` mode for the length of the stream. |
| **Priority** | the rank of an E1.31 source, from 0 to 200: the highest is shown. See [Several sources](../streaming/priorities). |
| **Project** | what is specific to a display: its size, its screens, its effects, its YAML. Megazillo and the Zillominee are two projects. |
| **Relay** | the program of the Zilloscope Cast add-on that receives E1.31 streams, chooses each display's source, sends it on and passes it to the cards. |
| **Screen** | what the display shows outside its modes: start, waiting, notification, update, waiting for a stream, offline. |
| **Simulator** | the display reproduced on a PC, in a web page, with the same code; Home Assistant sees it as a real device. |
| **Slot** | one of the seven screen places every project fills: start, waiting, notification, update, waiting for a stream, the stream seen from the card, offline. |
| **Step** | the 33 ms tick at which every animation moves, counted from a fixed date: the display and its mirrors compute the same frame at the same step. |
| **Universe** | an E1.31 packet of 170 pixels; a display takes as many as its pixels need, Megazillo 73. |
| **View** | a mode's drawing for a project: Megazillo's clock view, the Zillominee's. The base computes the mode's data, the view draws it. |
