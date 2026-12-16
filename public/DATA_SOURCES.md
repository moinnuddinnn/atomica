# ATOMICA Scientific Data Sources

## Periodic Table Database

Source: Bowserinator/Periodic-Table-JSON

https://github.com/Bowserinator/Periodic-Table-JSON

Pinned revision:

a4859536499c2cb7ddf2666d8273e4ec98084d0a

License: Creative Commons Attribution-ShareAlike 3.0

https://creativecommons.org/licenses/by-sa/3.0/

Original contributors include Bowserinator and
contributors to the upstream dataset and Wikipedia.

ATOMICA modifications include:

- Restriction to the 118 recognized elements.
- TypeScript schema normalization.
- Category normalization.
- Separate periodic table grid positions.
- Replacement of atomic weight values.
- Explicit prediction and missing-value indicators.
- Removal of unrelated descriptions and image assets.

The adapted dataset in src/data/elements/elements.ts
is distributed under CC BY-SA 3.0.

## Standard Atomic Weights

Commission on Isotopic Abundances and Atomic Weights.

Abridged Standard Atomic Weights 2024.

https://www.ciaaw.org/abridged-atomic-weights.htm

ATOMICA stores the abridged central values.

Uncertainties and full isotopic abundance intervals
are not yet represented.

Elements without standard atomic weights use null.

## Scientific Limitations

Electron configurations and periodic properties
are compiled secondary-source data.

Some superheavy element configurations are predicted.

A configuration not flagged as predicted by the source
is not necessarily experimentally verified.

Electron shell population is a count of electrons
associated with principal quantum numbers.

Shell populations do not imply classical trajectories.

Chemical classifications are not universally agreed
for every element.

Detached lanthanides and actinides have null group
values as an application layout convention.

## Data Units

- Atomic weight: dimensionless relative atomic mass
- Electronegativity: Pauling scale
- First ionization energy: kJ/mol
- Electron shell population: electron count

## Regeneration

Run npm run data:import from the repository root.

The generated database is committed to Git so normal
builds and simulations do not require internet access.

## Application License

ATOMICA's original software is MIT licensed.

Third-party datasets remain subject to their
respective licenses.
