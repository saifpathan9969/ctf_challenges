/**
 * Clue Generation Utilities
 * Helper functions for encoding messages in multiple layers
 */

/**
 * Convert string to hex
 */
function stringToHex(str) {
  return '0x' + Buffer.from(str, 'utf8').toString('hex');
}

/**
 * Convert hex to string
 */
function hexToString(hex) {
  const hexStr = hex.startsWith('0x') ? hex.slice(2) : hex;
  return Buffer.from(hexStr, 'hex').toString('utf8');
}

/**
 * Encode string to base64
 */
function encodeBase64(str) {
  return Buffer.from(str, 'utf8').toString('base64');
}

/**
 * Decode base64 to string
 */
function decodeBase64(base64Str) {
  return Buffer.from(base64Str, 'base64').toString('utf8');
}

/**
 * Caesar cipher encoder
 * @param {string} text - Text to encode
 * @param {number} shift - Number of positions to shift (default: 11 for Eleven)
 */
function caesarCipher(text, shift = 11) {
  return text
    .split('')
    .map(char => {
      if (char.match(/[a-z]/i)) {
        const code = char.charCodeAt(0);
        const isUpperCase = code >= 65 && code <= 90;
        const base = isUpperCase ? 65 : 97;
        return String.fromCharCode(((code - base + shift) % 26) + base);
      }
      return char;
    })
    .join('');
}

/**
 * Caesar cipher decoder
 */
function caesarDecipher(text, shift = 11) {
  return caesarCipher(text, 26 - shift);
}

/**
 * Alphabet wall cipher (reversed alphabet)
 * A=Z, B=Y, C=X, etc.
 */
function alphabetWallCipher(text) {
  return text
    .split('')
    .map(char => {
      if (char.match(/[a-z]/i)) {
        const code = char.charCodeAt(0);
        const isUpperCase = code >= 65 && code <= 90;
        const base = isUpperCase ? 65 : 97;
        const reversed = 25 - (code - base);
        return String.fromCharCode(reversed + base);
      }
      return char;
    })
    .join('');
}

/**
 * Text to Morse code
 */
const MORSE_CODE = {
  'A': '.-', 'B': '-...', 'C': '-.-.', 'D': '-..', 'E': '.', 'F': '..-.',
  'G': '--.', 'H': '....', 'I': '..', 'J': '.---', 'K': '-.-', 'L': '.-..',
  'M': '--', 'N': '-.', 'O': '---', 'P': '.--.', 'Q': '--.-', 'R': '.-.',
  'S': '...', 'T': '-', 'U': '..-', 'V': '...-', 'W': '.--', 'X': '-..-',
  'Y': '-.--', 'Z': '--..', ' ': '/'
};

function textToMorse(text) {
  return text
    .toUpperCase()
    .split('')
    .map(char => MORSE_CODE[char] || '')
    .join(' ');
}

/**
 * Morse code to binary array (0 = dot, 1 = dash)
 */
function morseToBinary(morse) {
  return morse
    .split('')
    .filter(char => char === '.' || char === '-')
    .map(char => char === '.' ? 0 : 1);
}

/**
 * Binary array to Morse code
 */
function binaryToMorse(binaryArray) {
  return binaryArray.map(bit => bit === 0 ? '.' : '-').join('');
}

/**
 * Morse code to text
 */
function morseToText(morse) {
  const reverseMorse = Object.fromEntries(
    Object.entries(MORSE_CODE).map(([k, v]) => [v, k])
  );
  
  return morse
    .split(' ')
    .map(code => reverseMorse[code] || '')
    .join('');
}

/**
 * Generate multi-layer encoded clue
 */
function generateMultiLayerClue(originalText) {
  console.log("\n🔮 Generating Multi-Layer Clue");
  console.log("=" .repeat(60));
  console.log("Original Text:", originalText);
  
  // Layer 1: Caesar cipher
  const caesarEncoded = caesarCipher(originalText, 11);
  console.log("\n1️⃣  Caesar Cipher (shift 11):", caesarEncoded);
  
  // Layer 2: Alphabet wall cipher
  const alphabetEncoded = alphabetWallCipher(caesarEncoded);
  console.log("2️⃣  Alphabet Wall Cipher:", alphabetEncoded);
  
  // Layer 3: Base64
  const base64Encoded = encodeBase64(alphabetEncoded);
  console.log("3️⃣  Base64 Encoded:", base64Encoded);
  
  // Layer 4: Hex
  const hexEncoded = stringToHex(base64Encoded);
  console.log("4️⃣  Hex Encoded:", hexEncoded);
  
  console.log("\n✅ Final encoded clue (for smart contract):", hexEncoded);
  console.log("=" .repeat(60));
  
  return hexEncoded;
}

/**
 * Decode multi-layer clue
 */
function decodeMultiLayerClue(hexEncoded) {
  console.log("\n🔓 Decoding Multi-Layer Clue");
  console.log("=" .repeat(60));
  console.log("Encoded Hex:", hexEncoded);
  
  // Layer 1: Hex to string
  const base64Str = hexToString(hexEncoded);
  console.log("\n1️⃣  Hex Decoded:", base64Str);
  
  // Layer 2: Base64 decode
  const alphabetStr = decodeBase64(base64Str);
  console.log("2️⃣  Base64 Decoded:", alphabetStr);
  
  // Layer 3: Alphabet wall decipher
  const caesarStr = alphabetWallCipher(alphabetStr); // Same function works both ways
  console.log("3️⃣  Alphabet Wall Deciphered:", caesarStr);
  
  // Layer 4: Caesar decipher
  const originalText = caesarDecipher(caesarStr, 11);
  console.log("4️⃣  Caesar Deciphered:", originalText);
  
  console.log("\n✅ Original Text:", originalText);
  console.log("=" .repeat(60));
  
  return originalText;
}

// Example usage and testing
if (require.main === module) {
  console.log("🎯 Stranger Things CTF - Clue Generator\n");
  
  // Test encoding
  const testMessage = "PRIVATE KEY PART ONE";
  const encoded = generateMultiLayerClue(testMessage);
  
  // Test decoding
  const decoded = decodeMultiLayerClue(encoded);
  
  // Verify
  console.log("\n✅ Verification:", testMessage === decoded ? "PASSED" : "FAILED");
  
  // Generate Morse code for Christmas lights
  console.log("\n🎄 Christmas Lights Morse Code");
  console.log("=" .repeat(60));
  const message = "ALPHA";
  const morse = textToMorse(message);
  const binary = morseToBinary(morse);
  console.log("Message:", message);
  console.log("Morse Code:", morse);
  console.log("Binary Array:", binary);
  console.log("Decoded:", morseToText(binaryToMorse(binary)));
  console.log("=" .repeat(60));
}

module.exports = {
  stringToHex,
  hexToString,
  encodeBase64,
  decodeBase64,
  caesarCipher,
  caesarDecipher,
  alphabetWallCipher,
  textToMorse,
  morseToBinary,
  binaryToMorse,
  morseToText,
  generateMultiLayerClue,
  decodeMultiLayerClue
};
