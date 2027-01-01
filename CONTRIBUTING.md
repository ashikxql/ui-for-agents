# How to contribute

Bug reports, ideas and pull requests are welcome.

## Report a bug

Open an issue with the component name, your browser, and what you expected to happen. A screenshot helps.

## Add or change a component

Please open an issue first for a new component, so we can agree on the idea. Each component should:

- be one `.tsx` file in the section it belongs to, with React as its only dependency
- work in light and dark, using `light-dark()` colors
- work at 320px wide and with the keyboard
- turn motion off for `prefers-reduced-motion`
- start its CSS class names with a short prefix of its own, such as `rb-`

Then open a pull request with a screenshot in light and dark.
