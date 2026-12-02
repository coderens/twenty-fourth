# Reference Asset Upload Checklist

The source archive was reviewed locally. These exact source files still need to be uploaded to this repository:

| Source file | Suggested repository path | Notes |
|---|---|---|
| `01.png` | `public/reference/01.png` | Original screenshot |
| `02.png` | `public/reference/02.png` | Original screenshot |
| `03.png` | `public/reference/03.png` | Original screenshot |
| `04.png` | `public/reference/04.png` | Original screenshot |
| `05.png` | `public/reference/05.png` | Original screenshot |
| `06.png` | `public/reference/06.png` | Original screenshot |
| `07.png` | `public/reference/07.png` | Original screenshot |
| `twenty-fourth-desktop.mp4` | `reference/twenty-fourth-desktop.mp4` | 132-second screen recording; use Git LFS because it exceeds 100 MB |

## Upload using GitHub

1. Open the repository and choose **Add file → Upload files**.
2. Upload the seven PNGs into `public/reference/`.
3. Install Git LFS locally, run `git lfs install`, then track the video with `git lfs track "*.mp4"`.
4. Add the MP4 and the generated `.gitattributes` file, commit and push.

The GitHub text-file connector used for the initial code commit cannot transfer binary PNG or MP4 content. No substitute or fake asset files have been created in their place.
