# GS brand asset

The web app uses the supplied GuideSoft logo stored in [`praveenkumar2014/guidesoft.skills`](https://github.com/praveenkumar2014/guidesoft.skills/blob/main/gslogo.png). App Router metadata points browser and Apple icon references, Open Graph, and Twitter previews at that exact PNG so the source artwork is not recreated or altered.

If the source repository or asset location changes, update `gsLogo` in `apps/web/app/layout.tsx` to the new canonical image URL. The icon is served from GitHub's raw-content host; deployments need network access to that host for the logo until the exact PNG is vendored into this repository.
