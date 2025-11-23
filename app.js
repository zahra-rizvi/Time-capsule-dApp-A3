const { ethers } = require('ethers');

// Contract ABI extracted from the JSON file
const TimeCapsuleABI = [
  {
    "anonymous": false,
    "inputs": [
      {
        "indexed": true,
        "internalType": "address",
        "name": "owner",
        "type": "address"
      },
      {
        "indexed": false,
        "internalType": "uint256",
        "name": "unlockTime",
        "type": "uint256"
      }
    ],
    "name": "CapsuleCreated",
    "type": "event"
  },
  {
    "anonymous": false,
    "inputs": [
      {
        "indexed": true,
        "internalType": "address",
        "name": "owner",
        "type": "address"
      },
      {
        "indexed": false,
        "internalType": "string",
        "name": "message",
        "type": "string"
      }
    ],
    "name": "CapsuleRevealed",
    "type": "event"
  },
  {
    "inputs": [],
    "name": "totalCapsulesCreated",
    "outputs": [
      {
        "internalType": "uint256",
        "name": "",
        "type": "uint256"
      }
    ],
    "stateMutability": "view",
    "type": "function",
    "constant": true
  },
  {
    "inputs": [
      {
        "internalType": "string",
        "name": "_message",
        "type": "string"
      },
      {
        "internalType": "uint256",
        "name": "_unlockTime",
        "type": "uint256"
      }
    ],
    "name": "createCapsule",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "revealCapsule",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "deleteCapsule",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "getUnlockStatus",
    "outputs": [
      {
        "internalType": "uint256",
        "name": "",
        "type": "uint256"
      },
      {
        "internalType": "bool",
        "name": "",
        "type": "bool"
      },
      {
        "internalType": "bool",
        "name": "",
        "type": "bool"
      }
    ],
    "stateMutability": "view",
    "type": "function",
    "constant": true
  },
  {
    "inputs": [],
    "name": "getCapsulesCount",
    "outputs": [
      {
        "internalType": "uint256",
        "name": "",
        "type": "uint256"
      }
    ],
    "stateMutability": "view",
    "type": "function",
    "constant": true
  }
];

// Contract address
const contractAddress = "0x015897deA950506AAf8B74DC212FF57D8a889dFc";

// Provider setup (using default provider for mainnet)
const provider = ethers.getDefaultProvider('mainnet'); // Change to 'sepolia', 'goerli', etc. for testnets

// If you have a wallet/signer, you can use:
// const privateKey = 'YOUR_PRIVATE_KEY';
// const wallet = new ethers.Wallet(privateKey, provider);
// const contractWithSigner = new ethers.Contract(contractAddress, TimeCapsuleABI, wallet);

// Create contract instance for read operations
const timeCapsuleContract = new ethers.Contract(contractAddress, TimeCapsuleABI, provider);

// Example functions to interact with the contract

async function getTotalCapsules() {
  try {
    const totalCapsules = await timeCapsuleContract.totalCapsulesCreated();
    console.log(`Total capsules created: ${totalCapsules.toString()}`);
    return totalCapsules;
  } catch (error) {
    console.error('Error getting total capsules:', error);
  }
}

async function getCapsulesCount() {
  try {
    const count = await timeCapsuleContract.getCapsulesCount();
    console.log(`Capsules count: ${count.toString()}`);
    return count;
  } catch (error) {
    console.error('Error getting capsules count:', error);
  }
}

async function getUnlockStatus() {
  try {
    // Note: This will only work with a signer that has a capsule
    const status = await timeCapsuleContract.getUnlockStatus();
    console.log(`Unlock Status:`);
    console.log(`- Unlock Time: ${status[0].toString()}`);
    console.log(`- Is Unlocked: ${status[1]}`);
    console.log(`- Is Revealed: ${status[2]}`);
    return status;
  } catch (error) {
    console.error('Error getting unlock status:', error);
  }
}

// Event listeners
function setupEventListeners() {
  // Listen for CapsuleCreated events
  timeCapsuleContract.on("CapsuleCreated", (owner, unlockTime, event) => {
    console.log(`New capsule created!`);
    console.log(`- Owner: ${owner}`);
    console.log(`- Unlock Time: ${unlockTime.toString()}`);
    console.log(`- Transaction: ${event.transactionHash}`);
  });

  // Listen for CapsuleRevealed events
  timeCapsuleContract.on("CapsuleRevealed", (owner, message, event) => {
    console.log(`Capsule revealed!`);
    console.log(`- Owner: ${owner}`);
    console.log(`- Message: ${message}`);
    console.log(`- Transaction: ${event.transactionHash}`);
  });

  console.log('Event listeners set up');
}

// Main function to demonstrate usage
async function main() {
  console.log('TimeCapsule Contract Interaction');
  console.log('================================');
  console.log(`Contract Address: ${contractAddress}`);
  console.log('');
  
  // Get contract info
  await getTotalCapsules();
  await getCapsulesCount();
  
  // Setup event listeners
  setupEventListeners();
  
  console.log('');
  console.log('Ready to interact with the TimeCapsule contract!');
}

// Run the main function
main().catch(console.error);

// Export for use in other modules
module.exports = {
  TimeCapsuleABI,
  contractAddress,
  timeCapsuleContract,
  getTotalCapsules,
  getCapsulesCount,
  getUnlockStatus,
  setupEventListeners
};