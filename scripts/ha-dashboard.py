#!/usr/bin/env python3
"""Megazillo's Home Assistant dashboard in the documentation (user/home-assistant/dashboard.md and its French twin).

The dashboard comes from the zilloscope-common repository: build/dashboards/megazillo.yaml, written by
projects/megazillo/home-assistant/dashboard.py for Megazillo's simulator. This script turns its simulator view into the
real device's dashboard (device Megazillo, entities megazillo_*, services esphome.megazillo_*, no test bench and no
relay), in French and in English, and helps take the screenshots of the page (illustrations/MAP.md, "Home Assistant
screenshots").

Usage:
  python3 scripts/ha-dashboard.py page [--common DIR]
      writes the dashboard's YAML into both pages (the folded block, and its line count)
  python3 scripts/ha-dashboard.py simulator [--common DIR] > dashboards.json
      the two dashboards pointed at the simulator, {"zs-doc-fr": config, "zs-doc-en": config}, for
      lovelace/config/save
  python3 scripts/ha-dashboard.py crop SCREENSHOT.png fr|en
      crops a full screenshot of a dashboard to its view and writes public/media/home-assistant/dashboard-<lang>.webp

DIR: the zilloscope-common repository (default: ../zilloscope-common, next to this one).
Needs PyYAML, and Pillow for crop."""
import argparse
import copy
import json
import re
import sys
from pathlib import Path

import yaml

ROOT = Path(__file__).resolve().parent.parent
PAGES = {'fr': ROOT / 'fr/user/home-assistant/dashboard.md', 'en': ROOT / 'user/home-assistant/dashboard.md'}
DETAILS = {'fr': r'Le YAML du tableau \((\d+) lignes\)', 'en': r"The dashboard's YAML \((\d+) lines\)"}
# The project's labels are French; their English names.
ENGLISH = {'Afficheur': 'Display', 'Luminosité': 'Brightness', 'Texte': 'Text', 'Envoyer': 'Send',
           'Horloge': 'Clock', 'Météo': 'Weather', 'Effets': 'Effects', 'Effet': 'Effect', 'Démarrer': 'Start',
           'Arrêter': 'Stop', 'Stream E1.31': 'E1.31 stream'}


class Dumper(yaml.SafeDumper):
    """Lists indented under their key, as in the pages."""

    def increase_indent(self, flow=False, indentless=False):
        return super().increase_indent(flow, False)


def device_view(simulator_view):
    view = copy.deepcopy(simulator_view)
    view['title'] = 'Megazillo'
    view['path'] = 'megazillo'
    text = json.dumps(view, ensure_ascii=False)
    text = text.replace('esphome.megazillo_sim_', 'esphome.megazillo_').replace('.megazillo_simulator_', '.megazillo_')
    text = text.replace('"Megazillo Simulator"', '"Megazillo"').replace('Megazillo (simulateur)', 'Megazillo')
    view = json.loads(text)
    for section in view['sections']:
        for card in section.get('cards', []):
            if card.get('type') == 'custom:zilloscope-card':
                card.pop('simulator', None)  # the simulator's test bench
                card.pop('relay', None)      # the add-on is optional: the page tells how to add it
    return view


def translate(node):
    if isinstance(node, dict):
        return {key: ENGLISH.get(value, value) if key in ('name', 'heading') and isinstance(value, str)
                else translate(value) for key, value in node.items()}
    if isinstance(node, list):
        return [translate(value) for value in node]
    return node


def dashboards(common):
    source = yaml.safe_load((common / 'build/dashboards/megazillo.yaml').read_text())
    simulator = next(view for view in source['views'] if view['path'] == 'simulateur')
    french = {'title': 'Megazillo', 'views': [device_view(simulator)]}
    return {'fr': french, 'en': translate(french)}


def to_yaml(config):
    return yaml.dump(config, Dumper=Dumper, allow_unicode=True, sort_keys=False, width=120)


def write_pages(common):
    for language, config in dashboards(common).items():
        page = PAGES[language]
        text = page.read_text()
        block = to_yaml(config)
        text, count = re.subn(r'```yaml\ntitle: Megazillo\n.*?```\n', lambda _: '```yaml\n' + block + '```\n', text,
                              count=1, flags=re.S)
        if count != 1:
            sys.exit(f'{page}: no dashboard YAML block (```yaml starting with "title: Megazillo")')
        lines = str(len(block.splitlines()))
        text = re.sub(DETAILS[language], lambda m: m.group(0).replace(m.group(1), lines), text, count=1)
        page.write_text(text)
        print(f'{page.relative_to(ROOT)}: {lines} lines')


def for_simulator(common):
    out = {}
    for language, config in dashboards(common).items():
        text = to_yaml(config).replace('esphome.megazillo_', 'esphome.megazillo_sim_')
        text = re.sub(r'\b(sensor|switch|number|text|select|button)\.megazillo_', r'\1.megazillo_simulator_', text)
        text = text.replace('device: Megazillo\n', 'device: Megazillo Simulator\n')
        out[f'zs-doc-{language}'] = yaml.safe_load(text)
    print(json.dumps(out, ensure_ascii=False))


def crop(screenshot, language):
    from PIL import Image, ImageChops
    image = Image.open(screenshot).convert('RGB')
    # Home Assistant's header (56 px) and sidebar (56 px folded, wider unfolded) are left out: the view is what
    # differs from the background, the colour of the bottom right corner.
    body = image.crop((56, 57, image.width, image.height))
    background = Image.new('RGB', body.size, body.getpixel((body.width - 2, body.height - 2)))
    box = ImageChops.difference(body, background).convert('L').point(lambda v: 255 if v > 12 else 0).getbbox()
    if box is None:
        sys.exit(f'{screenshot}: nothing but background')
    margin = 14
    left, top, right, bottom = box
    view = body.crop((max(0, left - margin), max(0, top - margin), min(body.width, right + margin),
                      min(body.height, bottom + margin)))
    out = ROOT / f'public/media/home-assistant/dashboard-{language}.webp'
    out.parent.mkdir(parents=True, exist_ok=True)
    view.save(out, quality=90, method=6)
    print(f'{out.relative_to(ROOT)}: {view.width} x {view.height}, {out.stat().st_size // 1024} KB')


def main():
    parser = argparse.ArgumentParser(description=__doc__.split('\n\n')[0])
    parser.add_argument('command', choices=['page', 'simulator', 'crop'])
    parser.add_argument('args', nargs='*')
    parser.add_argument('--common', type=Path, default=ROOT.parent / 'zilloscope-common')
    options = parser.parse_args()
    if options.command == 'page':
        write_pages(options.common)
    elif options.command == 'simulator':
        for_simulator(options.common)
    else:
        if len(options.args) != 2 or options.args[1] not in PAGES:
            parser.error('crop SCREENSHOT.png fr|en')
        crop(Path(options.args[0]), options.args[1])


if __name__ == '__main__':
    main()
