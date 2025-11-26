// Utility functions for decoding and encoding

/**
 * Convert hex to ASCII string
 */
function hexToAscii(hex) {
    let str = '';
    const hexStr = hex.startsWith('0x') ? hex.slice(2) : hex;
    
    for (let i = 0; i < hexStr.length; i += 2) {
        const charCode = parseInt(hexStr.substr(i, 2), 16);
        if (charCode !== 0) { // Skip null bytes
            str += String.fromCharCode(charCode);
        }
    }
    
    return str;
}

/**
 * Convert ASCII string to hex
 */
function asciiToHex(str) {
    let hex = '';
    for (let i = 0; i < str.length; i++) {
        hex += str.charCodeAt(i).toString(16).padStart(2, '0');
    }
    return '0x' + hex;
}

/**
 * Base64 decode
 */
function decodeBase64(base64Str) {
    try {
        return atob(base64Str);
    } catch (e) {
        console.error('Base64 decode error:', e);
        return null;
    }
}

/**
 * Base64 encode
 */
function encodeBase64(str) {
    try {
        return btoa(str);
    } catch (e) {
        console.error('Base64 encode error:', e);
        return null;
    }
}

/**
 * Caesar cipher decoder
 * @param {string} text - Text to decode
 * @param {number} shift - Shift amount (default: 11 for Eleven)
 */
function caesarDecipher(text, shift = 11) {
    return text.split('').map(char => {
        if (char.match(/[a-z]/i)) {
            const code = char.charCodeAt(0);
            const isUpperCase = code >= 65 && code <= 90;
            const base = isUpperCase ? 65 : 97;
            return String.fromCharCode(((code - base - shift + 26) % 26) + base);
        }
        return char;
    }).join('');
}

/**
 * Caesar cipher encoder
 */
function caesarCipher(text, shift = 11) {
    return text.split('').map(char => {
        if (char.match(/[a-z]/i)) {
            const code = char.charCodeAt(0);
            const isUpperCase = code >= 65 && code <= 90;
            const base = isUpperCase ? 65 : 97;
            return String.fromCharCode(((code - base + shift) % 26) + base);
        }
        return char;
    }).join('');
}

/**
 * Alphabet wall cipher (reversed alphabet)
 * A=Z, B=Y, C=X, etc.
 */
function alphabetWallCipher(text) {
    return text.split('').map(char => {
        if (char.match(/[a-z]/i)) {
            const code = char.charCodeAt(0);
            const isUpperCase = code >= 65 && code <= 90;
            const base = isUpperCase ? 65 : 97;
            const reversed = 25 - (code - base);
            return String.fromCharCode(reversed + base);
        }
        return char;
    }).join('');
}

/**
 * Morse code mapping
 */
const MORSE_CODE = {
    '.-': 'A', '-...': 'B', '-.-.': 'C', '-..': 'D', '.': 'E', '..-.': 'F',
    '--.': 'G', '....': 'H', '..': 'I', '.---': 'J', '-.-': 'K', '.-..': 'L',
    '--': 'M', '-.': 'N', '---': 'O', '.--.': 'P', '--.-': 'Q', '.-.': 'R',
    '...': 'S', '-': 'T', '..-': 'U', '...-': 'V', '.--': 'W', '-..-': 'X',
    '-.--': 'Y', '--..': 'Z', '/': ' '
};

/**
 * Convert binary array to Morse code
 * 0 = dot (.), 1 = dash (-)
 */
function binaryToMorse(binaryArray) {
    return binaryArray.map(bit => bit === 0 ? '.' : '-').join('');
}

/**
 * Decode Morse code to text
 */
function morseToText(morse) {
    // Split by spaces and decode each character
    const words = morse.split('  '); // Double space for word separation
    return words.map(word => {
        const chars = word.split(' ');
        return chars.map(char => MORSE_CODE[char] || '').join('');
    }).join(' ');
}

/**
 * Parse Morse code from binary array with word separation
 */
function parseMorseFromBinary(binaryArray) {
    let morse = '';
    let currentChar = '';
    
    for (let i = 0; i < binaryArray.length; i++) {
        const bit = binaryArray[i];
        
        if (bit === 0) {
            currentChar += '.';
        } else if (bit === 1) {
            currentChar += '-';
        }
        
        // Add space after every 2-4 bits (typical Morse character length)
        if (currentChar.length >= 2 && currentChar.length <= 4) {
            morse += currentChar + ' ';
            currentChar = '';
        }
    }
    
    // Add remaining character
    if (currentChar) {
        morse += currentChar;
    }
    
    return morse.trim();
}

/**
 * Format address for display
 */
function formatAddress(address) {
    if (!address) return '';
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
}

/**
 * Copy text to clipboard
 */
async function copyToClipboard(text) {
    try {
        await navigator.clipboard.writeText(text);
        return true;
    } catch (err) {
        console.error('Failed to copy:', err);
        return false;
    }
}

/**
 * Show notification
 */
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        background: ${type === 'success' ? 'rgba(0, 255, 0, 0.2)' : 'rgba(255, 0, 0, 0.2)'};
        border: 1px solid ${type === 'success' ? '#00ff00' : '#ff0000'};
        border-radius: 5px;
        color: ${type === 'success' ? '#00ff00' : '#ff0000'};
        z-index: 1000;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

/**
 * Validate Ethereum address
 */
function isValidAddress(address) {
    return /^0x[a-fA-F0-9]{40}$/.test(address);
}

/**
 * Hash string using keccak256
 */
function hashString(str) {
    return ethers.utils.keccak256(ethers.utils.toUtf8Bytes(str));
}

/**
 * Format transaction hash for display
 */
function formatTxHash(hash) {
    if (!hash) return '';
    return `${hash.slice(0, 10)}...${hash.slice(-8)}`;
}
