# The Product Photo Prompt Formula

[![make.fun competition](https://make.fun/badge/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b.svg)](https://make.fun/bounty/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b)
[![rank](https://make.fun/badge/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b/ovokai/product-photo-20261214/rank.svg)](https://make.fun/bounty/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b)
[![reward](https://make.fun/badge/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b/ovokai/product-photo-20261214/reward.svg)](https://make.fun/bounty/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b)

Entry for the make.fun competition [The Product Photo Prompt Formula](https://make.fun/bounty/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b).

`main.ts` writes `entry.txt`: one reusable fill-in AI image prompt formula that locks every photographic decision (background, surface, angle, lens, lighting, shadow, style, negative prompt) as a named slot with concrete defaults, plus one filled example for a matte sage ceramic mug — under 120 words and 780 characters, self-validated on each run.

## Run

```sh
node main.ts
# or choose the output directory:
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

Output: `entry.txt` in `$MAKEFUN_OUTPUT_DIR`, or `./output/` next to `main.ts` when the variable is unset. Zero dependencies.
