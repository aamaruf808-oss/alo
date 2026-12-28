# NOCTRA
Where Every Night Is Premiere Night.

A media hub in English and Bangla: browse, watchlist, history, profiles, your own videos with subtitles.
NOCTRA hosts no movies.

## Run
Serve this folder over HTTPS (GitHub Pages: Settings > Pages > Deploy from branch).

## Optional
- Posters, search, TV shows: set the `TMDB_API_KEY` secret for the `supabase/functions/tmdb` function, or enter your own key in Settings.
- Login, sync, watch party: run `supabase.sql` in a Supabase project and fill `config.js`.

This product uses the TMDB API but is not endorsed or certified by TMDB.

## Privacy and security
- Each account can read and write only its own row (row level security).
- The TMDB key stays on the server.
- Settings > Delete account removes the account and its cloud copy (`supabase/functions/delete-account`).
- The app works without an account.

License: MIT
