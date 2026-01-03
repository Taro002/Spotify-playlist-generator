const mood = "happy"; // basé sur analyse texte
const playlists = await spotifyApi.searchPlaylists(mood, { limit: 5 });

playlists.body.playlists.items.forEach(p => {
    console.log(p.name, p.external_urls.spotify);
});
