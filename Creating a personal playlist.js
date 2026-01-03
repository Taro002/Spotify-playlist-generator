const userId = 'spotify_user_id';
const playlist = await spotifyApi.createPlaylist(userId, 'Mood Playlist', { public: false });

const trackUris = playlists.body.playlists.items.flatMap(p => 
    p.tracks?.items?.map(t => t.uri) || []
);

await spotifyApi.addTracksToPlaylist(playlist.body.id, trackUris.slice(0, 50));
console.log('Playlist created:', playlist.body.external_urls.spotify);
