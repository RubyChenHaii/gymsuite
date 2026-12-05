<p align="center">
  <img src="shell/icons/icon-192.png" width="100">
</p>

<h1 align="center"> GymSuite </h1>

<h5 align="center">
  Your workouts. Your progress. One suite.
</h5>

<p align="center">
  <a href="./README.md">English</a> /
  <a href="./README.zh-TW.md">繁體中文</a>
</p>

## What is GymSuite?

GymSuite brings [GymReco](https://github.com/RubyChenHaii/gymreco) and [GymStats](https://github.com/RubyChenHaii/gymstats) together in a single Progressive Web App. 

Record your workouts with GymReco,

And Explore your training history, statistics, and achievements with GymStats — all within the same app environment.

By sharing the same local storage, GymStats can access workout records created in GymReco without manual export or import.

**Record once. Analyze anytime.**

## Live Demo

Open with iPhone Safari or Android Chrome:

👉 https://rubychenhaii.github.io/gymsuite/

Then: **Share → Add to Home Screen** for full-screen experience.

## Included Apps

GymSuite integrates GymReco and GymStats using Git Submodules, allowing those projects to remain independently maintained while providing a unified experience.

| App                                                 | Description                            | Repository                               |
| --------------------------------------------------- | -------------------------------------- | ---------------------------------------- |
| <img src="shell/icons/app-gymreco.png" width="50">  | **GymReco**：Workout logs              | https://github.com/RubyChenHaii/gymreco  |
| <img src="shell/icons/app-gymstats.png" width="50"> | **GymStats**：Analytics & achievements | https://github.com/RubyChenHaii/gymstats |

GymReco and GymStats are also available as independent Progressive Web Apps.

They continue to be developed and maintained separately, allowing users to choose between standalone apps and the integrated GymSuite experience.

## Data & Privacy

GymSuite stores workout data locally on your device. 

**Within GymSuite**, GymReco and GymStats share the same storage environment, allowing workout records to be accessed by both apps.

- No account required.

- No cloud database or server-side workout storage.

- Workout records remain on your device.

- GymStats reads workout data recorded through GymReco.

Your data is not automatically synced across devices.

## Data Migration & Backup

GymSuite, GymReco, and GymStats standalone apps use separate storage environments.

**Existing records from standalone GymReco and GymStats are not automatically transferred to GymSuite.**

To migrate your data:

1. Export your workout backup from standalone GymReco.

2. Open GymReco inside GymSuite.

3. Import your backup file.

**Important:** Removing GymSuite from your Home Screen may permanently delete the data stored inside it. Export a backup before removing the app.

## Structure

```
gymsuite/
├─ apps/            git submodules (gymreco, gymstats）
├─ shell/           Entry, Service Worker, manifest, icons
├─ scripts/
│  ├─ build.js
│  └─ deploy.js
└─ package.json
```

## Development

First-time setup:

```
git clone --recurse-submodules https://github.com/RubyChenHaii/gymsuite.git
cd gymsuite
```

Update & deploy (one command):

```
npm run release
```

## License

GymSuite uses separate licenses for source code and original visual assets:

| Content                                       | License                                                                   |
| --------------------------------------------- | ------------------------------------------------------------------------- |
| Source code, scripts, and configuration files | [MIT License](https://github.com/RubyChenHaii/gymsuite/blob/main/LICENSE) |
| Original icons, logos, and visual artwork     | [CC BY-NC 4.0](./LICENSE-ASSETS.md)                                       |

**Note:** Earlier versions of GymSuite were distributed under the MIT License without an explicit exclusion for visual assets. See [LICENSE-ASSETS.md](LICENSE-ASSETS.md) for details regarding the updated licensing terms.

GymReco and GymStats under `apps/` are separate projects under their own licenses.
