# Public deployment checks

Run `python3 verify_sites.py` from this repository with curl installed. The script checks the portfolio against the thirteen public links in the tracked index and validates application responses, including an ESC-10 example, the database catalogue, and browser model assets. GitHub Actions runs it on main pushes to this repository or on manual dispatch. It uses no deployment credentials and does not publish changes.

Each app uses its own repository and root Vercel configuration. Confirm the repository connection under each project's Git settings before relying on push-triggered releases. For manual releases, preview the exact Git commit first, exercise the app, then release the same commit to production. Check the production deployment's Git SHA and domain after the build finishes.

QueryLens requires production database settings. Its isolated preview returns a clear unavailable response when there is no database. Keep production credentials out of previews. Refresh generated frontend assets using each project's build instructions before deploying source changes.

## Release checks beyond HTTP

- Run the sample invoice, approve the reviewed result and verify JSON and CSV. Use the labelled SheetProof example to check stocktake totals and export.
- Score an ESC-10 clip and review an inbox post. Check that uploads and audio processing are clearly explained before submitting user data.
- Test the retail slider, CrisisLens caption masking, a handwritten digit and the traffic detector. Browser model files can take time to download on first use.
- Run a synthetic QueryLens query and a penguin stream. Inspect the CSV profile, traverse viewer and downloadable storefront draft.
