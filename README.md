# Alo
A media hub in English and Bangla: browse, watchlist, history, profiles, your own videos with subtitles.
Alo hosts no movies.

## Run
Serve this folder over HTTPS (GitHub Pages: Settings > Pages > Deploy from branch).

## Optional
- Posters, search, TV shows: set the `TMDB_API_KEY` secret for the `supabase/functions/tmdb` function, or enter your own key in Settings.
- Login, sync, watch party: run `supabase.sql` in a Supabase project and fill `config.js`.

This product uses the TMDB API but is not endorsed or certified by TMDB.

License: MIT
