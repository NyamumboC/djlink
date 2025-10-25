// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

contract SongRequest {
    struct Request {
        address patron;
        string song;
        string artist;
        uint256 tip;
        uint256 timestamp;
        bool fulfilled;
    }
    
    address public dj;
    Request[] public requests;
    uint256 public totalEarnings;
    
    event SongRequested(
        uint256 indexed requestId,
        address indexed patron,
        string song,
        string artist,
        uint256 tip
    );
    
    event RequestFulfilled(uint256 indexed requestId);
    
    constructor() {
        dj = msg.sender;
    }
    
    function requestSong(string memory _song, string memory _artist) external payable {
        require(msg.value > 0, "Tip required");
        require(bytes(_song).length > 0, "Song title required");
        require(bytes(_artist).length > 0, "Artist name required");
        
        requests.push(Request({
            patron: msg.sender,
            song: _song,
            artist: _artist,
            tip: msg.value,
            timestamp: block.timestamp,
            fulfilled: false
        }));
        
        totalEarnings += msg.value;
        
        emit SongRequested(
            requests.length - 1,
            msg.sender,
            _song,
            _artist,
            msg.value
        );
    }
    
    function fulfillRequest(uint256 _requestId) external {
        require(msg.sender == dj, "Only DJ can fulfill");
        require(_requestId < requests.length, "Invalid request ID");
        require(!requests[_requestId].fulfilled, "Already fulfilled");
        
        requests[_requestId].fulfilled = true;
        emit RequestFulfilled(_requestId);
    }
    
    function withdrawEarnings() external {
        require(msg.sender == dj, "Only DJ can withdraw");
        uint256 balance = address(this).balance;
        require(balance > 0, "No earnings to withdraw");
        
        totalEarnings = 0;
        payable(dj).transfer(balance);
    }
    
    function getRequestCount() external view returns (uint256) {
        return requests.length;
    }
    
    function getRequest(uint256 _requestId) external view returns (
        address patron,
        string memory song,
        string memory artist,
        uint256 tip,
        uint256 timestamp,
        bool fulfilled
    ) {
        Request memory req = requests[_requestId];
        return (req.patron, req.song, req.artist, req.tip, req.timestamp, req.fulfilled);
    }
}
