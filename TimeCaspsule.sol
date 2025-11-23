// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract TimeCapsule {
    // STRUCT: Defines the structure of a single Time Capsule
    struct Capsule {
        string message;
        uint256 unlockTime;
        bool isRevealed;
    }

    // STATE VARIABLE: Mapping to store capsules by owner address
    mapping(address => Capsule) private capsules;
    
    // STATE VARIABLE: Used to store the total number of capsules created
    uint256 public totalCapsulesCreated = 0; 
    
    // EVENT: Emitted when a new capsule is successfully stored
    event CapsuleCreated(address indexed owner, uint256 unlockTime);
    
    // EVENT: Emitted when a capsule is successfully retrieved/revealed
    event CapsuleRevealed(address indexed owner, string message);

    // --- WRITE FUNCTION 1 (Create/Set) ---
    // Stores a new time capsule for the caller.
    // It requires a future unlock time.
    function createCapsule(string memory _message, uint256 _unlockTime) public {
        require(_unlockTime > block.timestamp, "Unlock time must be in the future.");
        require(capsules[msg.sender].unlockTime == 0, "You already have a capsule.");

        capsules[msg.sender] = Capsule({
            message: _message,
            unlockTime: _unlockTime,
            isRevealed: false
        });
        
        totalCapsulesCreated++;
        emit CapsuleCreated(msg.sender, _unlockTime);
    }

    // --- WRITE FUNCTION 2 (Modify/Withdraw) ---
    // Allows the user to reveal the message ONLY if the unlock time has passed.
    function revealCapsule() public {
        Capsule storage userCapsule = capsules[msg.sender];
        
        require(userCapsule.unlockTime != 0, "No capsule found for this address.");
        require(block.timestamp >= userCapsule.unlockTime, "Capsule is still locked.");
        require(!userCapsule.isRevealed, "Capsule has already been revealed.");

        userCapsule.isRevealed = true;
        emit CapsuleRevealed(msg.sender, userCapsule.message);
    }
    
    // --- WRITE FUNCTION 3 (Utility/Administrative) ---
    // Deletes the capsule data (in case of error or change of mind)
    // Only possible if the capsule is NOT YET locked/revealed.
    function deleteCapsule() public {
        require(capsules[msg.sender].unlockTime != 0, "No capsule found.");
        require(block.timestamp < capsules[msg.sender].unlockTime, "Capsule cannot be deleted after it is unlocked.");
        
        // Deleting the mapping entry resets it to the default (unlockTime = 0)
        delete capsules[msg.sender];
    }


    // --- READ FUNCTION 1 (View) ---
    // Checks the current unlock status and time for the caller.
    function getUnlockStatus() public view returns (uint256, bool, bool) {
        return (
            capsules[msg.sender].unlockTime,
            block.timestamp >= capsules[msg.sender].unlockTime,
            capsules[msg.sender].isRevealed
        );
    }

    // --- READ FUNCTION 2 (View) ---
    // Standard read function for the public state variable.
    function getCapsulesCount() public view returns (uint256) {
        return totalCapsulesCreated;
    }
}