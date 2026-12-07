# ole

## Git workflow

- `test` is the integration branch for testing.
- `prod` is the production branch.
- Branch from `test` using `feat/<request-name>` and open a pull request into `test`.
- After testing passes, open a promotion pull request from `test` into `prod`.

## Instagram feed

Set the server-side `INSTAGRAM_ACCESS_TOKEN` environment variable to a valid Instagram Login user access token for the @olesikkim professional account with the `instagram_business_basic` permission. The homepage revalidates the feed hourly. Keep the token current and enable website embeds on the Instagram account.

You can also set `INSTAGRAM_POST_URLS` to comma-separated public @olesikkim post or Reel links. The homepage uses these when the API has no usable posts. If neither source has usable posts, the section displays three labeled sample cards. The Instagram profile link is always visible.
