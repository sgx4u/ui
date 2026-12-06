# 02: Tokens and Themes

**What to build:** A developer can write a DTCG 2025.10 **Token** file with a light and a dark **Theme**, and compile it to CSS variables and a Tailwind CSS 4 `@theme inline` block.

Scope:
- Read and validate DTCG colour, dimension, font family and alias Tokens, plus the groups the Recipes need.
- Emit CSS for `:root` and `.dark`, plus the `@theme inline` block.
- Ship a default Token file whose values are taken from the earlier SGX4U UI library's colours, radii and fonts, as reference only.

**Deferred sub-step** (unblocked when the toolkit is published): Declare foreground/background pairs and check them with `@sgx4u/contrast`, so a Theme whose declared text and background pair fails WCAG 2.2 AA is rejected with the pair, the ratio and a passing suggestion ([ADR 0006](../adr/0006-tokens-in-dtcg-styles-in-tailwind-4.md)). Do not install `@sgx4u/contrast` or invent a stand-in contrast library in this ticket.

Out of scope: Theme editing through Operations, brand themes beyond light and dark, and the contrast gate above until the toolkit is published.

**Blocked by:** [01: Repository and quality tooling](./01-repository-and-quality-tooling.md)

**Tests:** Focused unit tests for the compiler: a valid file compiles to the expected CSS (fixture comparison). An alias resolves. Each invalid shape is rejected with a message naming the Token. Tests through the `@sgx4u/ui` public entry wait until the UI library is ready. The failing-pair and exact 4.5:1 cases are part of the deferred contrast sub-step.

- [ ] The default Token file compiles to light and dark CSS variables and an `@theme inline` block.
- [ ] Aliases resolve, and a cycle or a missing alias is rejected by name.
- [ ] Compiling does nothing at import time, and the output is the same for the same input.
- [ ] Deferred: a pair below 4.5:1 is rejected with the pair, the ratio and a suggested passing colour, using `@sgx4u/contrast` once the toolkit is published.
