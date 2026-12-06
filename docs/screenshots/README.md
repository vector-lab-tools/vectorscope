# Screenshot slots

Full-res PNG at `screenshots/NAME.png`, 1600px WebP thumbnail at `screenshots/web/NAME.webp` using:

```bash
cwebp -q 82 -resize 1600 0 in.png -o web/out.webp
```

| Name | Captured from | Shows |
|---|---|---|
| `01-overview` | Trace → Token Trajectory on GPT-2, input `king` | Header, tabs and the 3D trajectory. Hero slot. |
| `02-inspect-embedding-table` | Inspect → Embedding Table on GPT-2, sample size 3000 | Matrix statistics, 3D projection of sampled tokens |
| `03-trace-layer-probe` | Trace → Layer Probe on GPT-2, layer 8, `The cat sat on the mat` | Token-to-token cosine similarity heatmap |
| `04-trace-generation-vector` | Trace → Generation Vector on GPT-2, default prompt | Token chips, scrubber, six panel tabs |
| `05-critique-phase1` | Critique → Grammar Steering phase 1, default pairs, after extraction | Steering norm and separability by layer |
| `06-critique-phase2` | Critique → Grammar Steering phase 2, layer 3, scales -3, 0, 3 | Completions side by side |

Preview the page locally with `python3 -m http.server --directory docs 8080` and open `http://localhost:8080`.
