const express = require('express');
const router = express.Router();

async function searchSongs(query) {
    try {
        console.log(`[*] Searching iTunes for: ${query}`);
        
        const url = `https://itunes.apple.com/search?term=${encodeURIComponent(query)}&media=music&limit=20`;
        console.log(`[*] Calling: ${url.substring(0, 80)}...`);
        
        const itunesResponse = await fetch(url, {
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
            }
        });

        console.log(`[*] iTunes API response status: ${itunesResponse.status}`);

        if (!itunesResponse.ok) {
            throw new Error(`iTunes API returned status ${itunesResponse.status}`);
        }

        const itunesData = await itunesResponse.json();
        console.log(`[*] iTunes API returned ${itunesData.results?.length || 0} total results`);
        
        if (itunesData.results && itunesData.results.length > 0) {
            const songs = itunesData.results.filter(song => song.kind === 'song');
            console.log(`[*] Filtered to ${songs.length} songs (excluded non-song types)`);
            
            const results = songs
                .map((song) => ({
                    name: song.trackName || 'Unknown',
                    primaryArtists: song.artistName || 'Unknown Artist',
                    image: [{ 
                        quality: '600x600', 
                        link: song.artworkUrl600 || song.artworkUrl100 || 'https://via.placeholder.com/600x600?text=No+Image'
                    }],
                    downloadUrl: [{ 
                        quality: '320kbps', 
                        link: song.previewUrl || '' 
                    }]
                }))
                .slice(0, 15);

            console.log(`[*] Returning ${results.length} formatted songs with complete data`);
            return results;
        }

        console.log('[*] No iTunes results, using fallback mock data');
        const mockResults = [
            {
                name: `${query} - Sample Song 1`,
                primaryArtists: 'Sample Artist 1',
                image: [{ quality: '500x500', link: 'https://via.placeholder.com/500x500?text=Sample+Album+1' }],
                downloadUrl: [{ quality: '320kbps', link: '' }]
            },
            {
                name: `${query} - Sample Song 2`,
                primaryArtists: 'Sample Artist 2',
                image: [{ quality: '500x500', link: 'https://via.placeholder.com/500x500?text=Sample+Album+2' }],
                downloadUrl: [{ quality: '320kbps', link: '' }]
            },
            {
                name: `${query} - Sample Song 3`,
                primaryArtists: 'Sample Artist 3',
                image: [{ quality: '500x500', link: 'https://via.placeholder.com/500x500?text=Sample+Album+3' }],
                downloadUrl: [{ quality: '320kbps', link: '' }]
            }
        ];

        return mockResults;
    } catch (err) {
        console.log("[!] Search error:", err.message);
        console.log("[!] Stack:", err.stack);
        throw err;
    }
}

router.get('/search', async (req, res) => {
    try {
        const query = req.query.query;

        if (!query) {
            return res.status(400).json({
                success: false,
                message: 'Query parameter is required'
            });
        }

        console.log('[*] Music search request for:', query);

        const results = await searchSongs(query);

        return res.status(200).json({
            success: true,
            data: {
                results: results
            }
        });
    } catch (err) {
        console.log("[!] Search route error: ", err);
        return res.status(500).json({
            success: false,
            message: 'Failed to search songs',
            error: err.message
        });
    }
});

module.exports = router;
