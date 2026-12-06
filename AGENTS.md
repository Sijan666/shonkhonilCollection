# Project Rules

- Every Next.js `<Image>` must preserve aspect ratio (`style={{ width: "auto", height: "auto" }}` or exact matching dimensions when CSS resizes one axis), every `<Image fill>` must have a `relative` direct parent and accurate `sizes` prop, and zero browser `<Image>` warnings are allowed.
