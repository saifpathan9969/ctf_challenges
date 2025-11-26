const { ethers } = require("ethers");

/**
 * Fragment Helper Utilities
 * Tools for encoding episode numbers and generating password hashes
 */

/**
 * Encode episode number as hex bytes32
 * Format: SSEEММ (Season, Episode, Minutes)
 * Example: "010803" -> Episode 1, Season 8, 03 minutes
 */
function encodeEpisodeNumber(season, episode, minutes) {
    const episodeStr = `${season.toString().padStart(2, '0')}${episode.toString().padStart(2, '0')}${minutes.toString().padStart(2, '0')}`;
    const hex = '0x' + Buffer.from(episodeStr, 'utf8').toString('hex').padEnd(64, '0');
    return hex;
}

/**
 * Decode episode number from hex bytes32
 */
function decodeEpisodeNumber(hexBytes) {
    const hexStr = hexBytes.startsWith('0x') ? hexBytes.slice(2) : hexBytes;
    const buffer = Buffer.from(hexStr, 'hex');
    const episodeStr = buffer.toString('utf8').replace(/\0/g, '');
    
    if (episodeStr.length >= 6) {
        return {
            season: parseInt(episodeStr.substring(0, 2)),
            episode: parseInt(episodeStr.substring(2, 4)),
            minutes: parseInt(episodeStr.substring(4, 6)),
            raw: episodeStr
        };
    }
    return null;
}

/**
 * Generate password hash for character names
 */
function hashPassword(password) {
    return ethers.keccak256(ethers.toUtf8Bytes(password));
}

/**
 * Split flag into fragments
 */
function splitFlag(flag, numFragments = 3) {
    const fragments = [];
    const partLength = Math.ceil(flag.length / numFragments);
    
    for (let i = 0; i < numFragments; i++) {
        const start = i * partLength;
        const end = Math.min(start + partLength, flag.length);
        fragments.push(flag.substring(start, end));
    }
    
    return fragments;
}

/**
 * Combine fragments back into flag
 */
function combineFragments(fragments) {
    return fragments.join('');
}

/**
 * Generate all fragment data for deployment
 */
function generateFragmentData() {
    const fragments = [
        {
            id: 0,
            season: 1,
            episode: 8,
            minutes: 3,
            character: "Eleven",
            hint: "The girl with psychic powers"
        },
        {
            id: 1,
            season: 2,
            episode: 5,
            minutes: 4,
            character: "Dustin",
            hint: "The one with the hat and Demogorgon pet"
        },
        {
            id: 2,
            season: 3,
            episode: 2,
            minutes: 7,
            character: "Hopper",
            hint: "The chief of police"
        }
    ];
    
    return fragments.map(f => ({
        ...f,
        encoded: encodeEpisodeNumber(f.season, f.episode, f.minutes),
        passwordHash: hashPassword(f.character)
    }));
}

// Example usage and testing
if (require.main === module) {
    console.log("🧠 Mind Flayer Fragment Helper\n");
    console.log("=" .repeat(60));
    
    // Generate fragment data
    const fragmentData = generateFragmentData();
    
    console.log("Fragment Data:");
    fragmentData.forEach(f => {
        console.log(`\nFragment ${f.id}:`);
        console.log(`  Episode: S${f.season}E${f.episode} at ${f.minutes} minutes`);
        console.log(`  Encoded: ${f.encoded}`);
        console.log(`  Character: ${f.character}`);
        console.log(`  Password Hash: ${f.passwordHash}`);
        console.log(`  Hint: ${f.hint}`);
        
        // Test decoding
        const decoded = decodeEpisodeNumber(f.encoded);
        console.log(`  Decoded: ${decoded.raw} (S${decoded.season}E${decoded.episode}:${decoded.minutes})`);
    });
    
    console.log("\n" + "=" .repeat(60));
    
    // Test flag splitting
    const testFlag = "FLAG{THE_MIND_FLAYER_HAS_BEEN_DEFEATED_HAWKINS_IS_SAFE}";
    console.log("\nFlag Splitting Test:");
    console.log("Original Flag:", testFlag);
    
    const fragments = splitFlag(testFlag, 3);
    console.log("\nFragments:");
    fragments.forEach((f, i) => console.log(`  Fragment ${i}: ${f}`));
    
    const combined = combineFragments(fragments);
    console.log("\nCombined:", combined);
    console.log("Match:", combined === testFlag ? "✅ PASS" : "❌ FAIL");
    
    console.log("\n" + "=" .repeat(60));
    
    // Character password hashes
    console.log("\nCharacter Password Hashes:");
    const characters = ["Eleven", "Dustin", "Hopper", "Mike", "Will", "Lucas", "Max", "Joyce"];
    characters.forEach(char => {
        console.log(`  ${char.padEnd(10)}: ${hashPassword(char)}`);
    });
}

module.exports = {
    encodeEpisodeNumber,
    decodeEpisodeNumber,
    hashPassword,
    splitFlag,
    combineFragments,
    generateFragmentData
};
