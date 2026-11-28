# Downloads for Dupin

List `~/Downloads` newest first in [Dupin](https://dupin.app), including files you haven't opened yet. Type `dl` and a space, then part of a name to narrow the list, such as `dl pdf`.

## Install

```sh
dupin ext install github:juninaba/dupin-downloads-manager
```

If `dupin` isn't on your `PATH`, run `/Applications/Dupin.app/Contents/MacOS/dupin` instead.

Then:

1. Turn on **Extensions folder** in Settings → Extensions, or set `extensions = true` in `~/.config/dupin/config.toml`.
2. Type `dl` and a space in Dupin, and turn **Downloads** on.
3. Allow what it asks for:
   - list the folder `~/Downloads`, to learn its full path;
   - run `/bin/ls -l -n -i -t -D %s Downloads` while you type, to list it newest first;
   - run `/usr/bin/open` on the file you choose, asked the first time you press Enter.

If macOS asks whether Dupin may access your Downloads folder, allow it.

## Using it

- `dl` and a space lists everything in `~/Downloads`, newest first, with how long ago each was modified.
- Typing keeps the names that hold every word you type, in any case, such as `dl pdf` or `dl 請求書`.
- Enter opens the file in its default app. → or ⌘K offers **Reveal in Finder** and **Copy Path**, which copies its absolute path.

## Limits

- Newest means most recently modified, as `ls -t` sorts. A file unpacked from an archive keeps the time stored in the archive.
- Hidden files are left out, and the list holds the 500 newest items.

## Develop

```sh
dupin ext check .
dupin ext test .   # replays fixtures/downloads.json
dupin ext dev .    # keeps a development copy in Dupin's extensions folder
```
