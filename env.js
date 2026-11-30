// Runtime configuration for Sift.
// Deploys overwrite this file with production values (see .github/workflows/deploy.yml).
// env: 'dev' or 'prod'. showSamples defaults to true outside prod.
// clientId: when set, Sift skips the client ID setup dialog and uses these OAuth client IDs.
window.SIFT_ENV = {
  env: 'dev',
  showSamples: true,
  clientId: {
    gmail: '',
    outlook: '',
  },
};
