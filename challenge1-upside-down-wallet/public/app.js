// Main application logic
let provider;
let signer;
let contract;
let userAddress;

// Initialize app when page loads
window.addEventListener('load', async () => {
    console.log('🌀 Initializing Upside Down Wallet Challenge...');
    
    // Check if MetaMask is installed
    if (typeof window.ethereum === 'undefined') {
        document.getElementById('walletError').textContent = 
            '⚠️ MetaMask not detected! Please install MetaMask to continue.';
        document.getElementById('walletError').classList.remove('hidden');
        return;
    }
    
    // Setup event listeners
    setupEventListeners();
    
    // Check if already connected
    const accounts = await window.ethereum.request({ method: 'eth_accounts' });
    if (accounts.length > 0) {
        await connectWallet();
    }
});

/**
 * Setup all event listeners
 */
function setupEventListeners() {
    document.getElementById('connectWallet').addEventListener('click', connectWallet);
    document.getElementById('loadLights').addEventListener('click', loadChristmasLights);
    document.getElementById('loadAlphabet').addEventListener('click', loadAlphabetWall);
    document.getElementById('unlockGate').addEventListener('click', unlockGate);
    document.getElementById('submitFlag').addEventListener('click', submitFlag);
    
    // Listen for account changes
    window.ethereum.on('accountsChanged', handleAccountsChanged);
    window.ethereum.on('chainChanged', () => window.location.reload());
}

/**
 * Connect to MetaMask wallet
 */
async function connectWallet() {
    try {
        console.log('Connecting to MetaMask...');
        
        // Request account access
        const accounts = await window.ethereum.request({ 
            method: 'eth_requestAccounts' 
        });
        
        userAddress = accounts[0];
        
        // Initialize ethers provider
        provider = new ethers.providers.Web3Provider(window.ethereum);
        signer = provider.getSigner();
        
        // Check network
        const network = await provider.getNetwork();
        if (network.chainId !== CONFIG.NETWORK_ID) {
            await switchNetwork();
            return;
        }
        
        // Initialize contract
        contract = new ethers.Contract(
            CONFIG.CONTRACT_ADDRESS,
            CONFIG.CONTRACT_ABI,
            signer
        );
        
        // Update UI
        document.getElementById('connectWallet').textContent = 'Connected';
        document.getElementById('connectWallet').disabled = true;
        document.getElementById('walletAddress').textContent = formatAddress(userAddress);
        document.getElementById('networkName').textContent = CONFIG.NETWORK_NAME;
        document.getElementById('walletInfo').classList.remove('hidden');
        
        showNotification('Wallet connected successfully!', 'success');
        
        // Load initial data
        await loadInitialData();
        
    } catch (error) {
        console.error('Connection error:', error);
        document.getElementById('walletError').textContent = 
            `❌ Connection failed: ${error.message}`;
        document.getElementById('walletError').classList.remove('hidden');
    }
}

/**
 * Switch to Sepolia network
 */
async function switchNetwork() {
    try {
        await window.ethereum.request({
            method: 'wallet_switchEthereumChain',
            params: [{ chainId: '0x' + CONFIG.NETWORK_ID.toString(16) }],
        });
        await connectWallet();
    } catch (error) {
        if (error.code === 4902) {
            showNotification('Please add Sepolia network to MetaMask', 'error');
        } else {
            showNotification('Failed to switch network', 'error');
        }
    }
}

/**
 * Handle account changes
 */
function handleAccountsChanged(accounts) {
    if (accounts.length === 0) {
        location.reload();
    } else if (accounts[0] !== userAddress) {
        location.reload();
    }
}

/**
 * Load initial data from contract
 */
async function loadInitialData() {
    try {
        // Load first clue (always available)
        await loadClue(0);
        
        // Check gate progress
        await updateGateProgress();
        
    } catch (error) {
        console.error('Error loading initial data:', error);
    }
}

/**
 * Load a specific clue from the contract
 */
async function loadClue(clueId) {
    try {
        const clueData = await contract.getElevensMessage(clueId);
        document.getElementById(`clue${clueId}`).textContent = clueData;
        
        // Show decode button if clue is available
        const decodeBtn = document.getElementById(`decodeBtn${clueId}`);
        if (decodeBtn) {
            decodeBtn.classList.remove('hidden');
        }
        
    } catch (error) {
        console.error(`Error loading clue ${clueId}:`, error);
    }
}

/**
 * Decode a clue
 */
async function decodeClue(clueId) {
    try {
        const clueHex = document.getElementById(`clue${clueId}`).textContent;
        const decoded = hexToAscii(clueHex);
        
        document.getElementById(`decoded${clueId}`).textContent = 
            `Decoded: ${decoded}`;
        document.getElementById(`decoded${clueId}`).classList.remove('hidden');
        
    } catch (error) {
        console.error('Decode error:', error);
        showNotification('Failed to decode clue', 'error');
    }
}

/**
 * Load Christmas lights Morse code
 */
async function loadChristmasLights() {
    try {
        const lights = await contract.getChristmasLights();
        
        // Display lights
        const lightsDisplay = document.getElementById('christmasLights');
        lightsDisplay.innerHTML = '';
        
        lights.forEach((bit, index) => {
            const light = document.createElement('div');
            light.className = `light ${bit.toString() === '0' ? 'dot' : 'dash'}`;
            light.textContent = bit.toString();
            lightsDisplay.appendChild(light);
        });
        
        // Decode Morse
        const binaryArray = lights.map(b => parseInt(b.toString()));
        const morse = parseMorseFromBinary(binaryArray);
        const text = morseToText(morse);
        
        document.getElementById('morseDecoded').textContent = 
            `Morse: ${morse}\nDecoded: ${text}`;
        document.getElementById('morseDecoded').classList.remove('hidden');
        
        showNotification('Christmas lights loaded!', 'success');
        
    } catch (error) {
        console.error('Error loading lights:', error);
        showNotification('Failed to load Christmas lights', 'error');
    }
}

/**
 * Load alphabet wall
 */
async function loadAlphabetWall() {
    try {
        const alphabet = await contract.getAlphabetWall();
        
        document.getElementById('alphabetWall').textContent = alphabet;
        document.getElementById('alphabetWall').classList.remove('hidden');
        
        showNotification('Alphabet wall loaded!', 'success');
        
    } catch (error) {
        console.error('Error loading alphabet:', error);
        showNotification('Failed to load alphabet wall', 'error');
    }
}

/**
 * Unlock a gate
 */
async function unlockGate() {
    try {
        const gateNumber = parseInt(document.getElementById('gateNumber').value);
        const solution = document.getElementById('solution').value.trim();
        
        if (!solution) {
            showNotification('Please enter a solution', 'error');
            return;
        }
        
        // Hash the solution
        const solutionHash = hashString(solution);
        
        showNotification('Unlocking gate... Please confirm transaction', 'info');
        
        // Call contract
        const tx = await contract.unlockGate(gateNumber, solutionHash);
        showNotification('Transaction sent! Waiting for confirmation...', 'info');
        
        await tx.wait();
        
        // Update UI
        document.getElementById('unlockResult').textContent = 
            `✅ Gate ${gateNumber} unlocked successfully!`;
        document.getElementById('unlockResult').className = 'result-message success';
        document.getElementById('unlockResult').classList.remove('hidden');
        
        showNotification(`Gate ${gateNumber} unlocked!`, 'success');
        
        // Update gate progress
        await updateGateProgress();
        
        // Load next clue if available
        if (gateNumber + 1 < 4) {
            await loadClue(gateNumber + 1);
        }
        
        // Clear input
        document.getElementById('solution').value = '';
        
    } catch (error) {
        console.error('Unlock error:', error);
        document.getElementById('unlockResult').textContent = 
            `❌ Failed to unlock gate: ${error.message}`;
        document.getElementById('unlockResult').className = 'result-message error';
        document.getElementById('unlockResult').classList.remove('hidden');
        showNotification('Failed to unlock gate', 'error');
    }
}

/**
 * Update gate progress display
 */
async function updateGateProgress() {
    try {
        for (let i = 0; i < 4; i++) {
            const isUnlocked = await contract.hasUnlockedGate(userAddress, i);
            const gateElement = document.getElementById(`gate${i}`);
            
            if (isUnlocked) {
                gateElement.classList.add('unlocked');
                gateElement.querySelector('.gate-status').textContent = '✅ Unlocked';
            }
        }
        
        // Check if all gates are unlocked
        const completed = await contract.hasCompletedChallenge(userAddress);
        if (completed) {
            await revealTargetWallet();
        }
        
    } catch (error) {
        console.error('Error updating gate progress:', error);
    }
}

/**
 * Reveal target wallet after all gates unlocked
 */
async function revealTargetWallet() {
    try {
        const targetWallet = await contract.getTargetWallet();
        
        document.getElementById('targetWallet').textContent = targetWallet;
        document.getElementById('targetSection').classList.remove('hidden');
        
        showNotification('All gates unlocked! Target wallet revealed!', 'success');
        
    } catch (error) {
        console.error('Error revealing target wallet:', error);
    }
}

/**
 * Submit flag
 */
async function submitFlag() {
    try {
        const flag = document.getElementById('flagInput').value.trim();
        
        if (!flag) {
            showNotification('Please enter a flag', 'error');
            return;
        }
        
        // Validate flag format
        if (!flag.startsWith('FLAG{') || !flag.endsWith('}')) {
            document.getElementById('flagResult').textContent = 
                '❌ Invalid flag format. Must be FLAG{...}';
            document.getElementById('flagResult').className = 'result-message error';
            document.getElementById('flagResult').classList.remove('hidden');
            return;
        }
        
        // Hash and compare
        const flagHash = hashString(flag);
        
        if (flagHash === CONFIG.FLAG_HASH) {
            document.getElementById('flagResult').innerHTML = 
                `✅ <strong>Correct! Friends don't lie... and neither do you!</strong><br>
                You've closed the gate and retrieved the wallet!<br>
                🎉 Challenge Complete! 🎉`;
            document.getElementById('flagResult').className = 'result-message success';
            document.getElementById('flagResult').classList.remove('hidden');
            showNotification('🎉 Challenge completed!', 'success');
        } else {
            document.getElementById('flagResult').textContent = 
                '❌ Incorrect flag. Keep searching in the Upside Down...';
            document.getElementById('flagResult').className = 'result-message error';
            document.getElementById('flagResult').classList.remove('hidden');
            showNotification('Incorrect flag', 'error');
        }
        
    } catch (error) {
        console.error('Flag submission error:', error);
        showNotification('Error submitting flag', 'error');
    }
}
