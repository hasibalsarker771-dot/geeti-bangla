# গীতি: Learn Bangla

বাংলা, প্রথম অক্ষর থেকে সাহিত্য পর্যন্ত। Free Bangla learning for beginners, heritage speakers and native speakers.

- A 13-unit course, 29 practice games, a dictionary, 18 regional dialects
- About 200 classic books, a guide to them, and a sourced history of the Bangla book, Tagore's own voice, 38 stories read aloud
- Harmonium and taal, a history of Bengal, a directory of 81 Bangla resources
- Profiles, levels and rewards. Works offline once opened

## Use it
**Web:** the GitHub Pages address of this repository.
**Android:** [download geeti.apk](../../releases/latest/download/geeti.apk) and open it on the phone.
**iPhone:** open the web address in Safari, then Share, Add to Home Screen.

## In this repository
| Folder | What |
|---|---|
| `site` | The website and app, plain HTML, CSS and JavaScript |
| `server` | Log-in, points, sharing and review. One file, no packages |
| `mobile` | Android and iPhone projects (Capacitor), store text and pictures |

## Turn on
1. **Website:** Settings, Pages, Source: GitHub Actions. Then run the "Website" workflow.
2. **Android download:** run the "Android app" workflow. Add the `KEYSTORE_BASE64` and `KEYSTORE_PASSWORD` secrets first (see `mobile/GUIDE.md`), or later versions will not install over earlier ones.
3. **Log-in:** host the server (`server/DEPLOY.md`, or `render.yaml` on Render), then set the repository variables `GEETI_API` (its https address) and `GEETI_CONTACT`, and list the website's address in the server's `APP_ORIGINS`.

## Credits and rights
**© 2026 Al Hasib Rizon. All rights reserved.** Free to use for learning, teaching and reading. Our code, design, writing, keyboard layouts and name may not be copied or sold without permission: see [LICENSE](LICENSE). Words, dialects and voices that people contribute are open to everyone under CC BY 4.0. Work by other people keeps its own licence: see [THIRD-PARTY.md](THIRD-PARTY.md).

- Books: [bongboi](https://github.com/eedeidk/bongboi), CC BY-NC 4.0, and [Bengali Wikisource](https://bn.wikisource.org/), CC BY-SA 4.0. **Do not sell this app or add advertising while they are included.**
- Recordings stream from Wikimedia Commons: Tagore's voice and the anthem, public domain; stories read by Tisha Mukherjee and recorded by Paramanu Sarkar, CC BY-SA 4.0; instrumentals by Paramanu Sarkar, CC BY 4.0; Sukumar Ray read by Bodhisattwa, CC BY-SA 4.0; poems from LibriVox and Titodutta.
- Pictures: Microsoft Fluent Emoji, MIT. Icons: Lucide, ISC. Fonts: Tiro Bangla and Hind Siliguri, OFL.
- Lesson audio is computer-generated with a Coqui VITS voice. Dialect lines are approximate. Corrections from native speakers are welcome.
