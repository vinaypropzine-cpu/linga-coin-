import { useState, useEffect } from 'react';
import { ethers } from 'ethers';
import LingaCoinABI from './abi/LingaCoin.json';
import './App.css';

// Your Contract Address (Polygon Amoy)
const CONTRACT_ADDRESS = "0xeef1a0F81C157c9EdB2b5224d3b1619664a97ef4"; 

function App() {
  const [account, setAccount] = useState(null);
  const [balance, setBalance] = useState("0");
  const [recipient, setRecipient] = useState("");
  const [amount, setAmount] = useState("");
  const [status, setStatus] = useState({ type: "", message: "" });
  const [loading, setLoading] = useState(false);

  const connectWallet = async () => {
    if (window.ethereum) {
      try {
        const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
        setAccount(accounts[0]);
      } catch (error) {
        console.error("Connection failed", error);
      }
    } else {
      alert("Please install MetaMask!");
    }
  };

  const getBalance = async () => {
    if (!account) return;
    try {
      const provider = new ethers.BrowserProvider(window.ethereum);
      const contract = new ethers.Contract(CONTRACT_ADDRESS, LingaCoinABI.abi, provider);
      const rawBalance = await contract.balanceOf(account);
      const formattedBalance = ethers.formatUnits(rawBalance, 18);
      // Format to 2 decimal places for cleaner look
      setBalance(parseFloat(formattedBalance).toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 2 }));
    } catch (error) {
      console.error("Error fetching balance:", error);
    }
  };

  const transferTokens = async () => {
    if (!account || !amount || !recipient) return;
    setLoading(true);
    setStatus({ type: "loading", message: "Confirm in MetaMask..." });
    
    try {
      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      const contract = new ethers.Contract(CONTRACT_ADDRESS, LingaCoinABI.abi, signer);
      const amountToSend = ethers.parseUnits(amount, 18);
      
      const tx = await contract.transfer(recipient, amountToSend);
      setStatus({ type: "loading", message: "Transaction Sent! Waiting..." });
      
      await tx.wait();
      setStatus({ type: "success", message: "Transfer Successful! 🎉" });
      setAmount(""); // Clear input
      getBalance(); // Refresh balance
    } catch (error) {
      setStatus({ type: "error", message: "Transaction Failed ❌" });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (account) getBalance();
  }, [account]);

  return (
    <div className="container">
      <div className="card">
        <h1 className="logo">Linga Coin</h1>
        <p className="subtitle">Official Dashboard • Polygon Amoy</p>

        {!account ? (
          <button className="btn-primary" onClick={connectWallet}>
            Connect Wallet
          </button>
        ) : (
          <div>
            {/* Balance Card */}
            <div className="balance-box">
              <div className="balance-label">Current Balance</div>
              <div className="balance-amount">{balance}</div>
              <div className="balance-label">LINGA</div>
            </div>

            {/* Transfer Section */}
            <div style={{ textAlign: 'left', marginBottom: '8px', color: '#ccc', fontSize: '0.9rem' }}>Send Tokens</div>
            <input 
              type="text" 
              placeholder="Recipient Address (0x...)" 
              value={recipient}
              onChange={(e) => setRecipient(e.target.value)}
            />
            <input 
              type="number" 
              placeholder="Amount to send" 
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
            
            <button 
              className="btn-primary" 
              onClick={transferTokens}
              disabled={loading}
              style={{ opacity: loading ? 0.7 : 1 }}
            >
              {loading ? "Processing..." : "Send Tokens 🚀"}
            </button>

            {/* Status Message */}
            <div className={`status-msg status-${status.type}`}>
              {status.message}
            </div>
            
            <p style={{ marginTop: '20px', fontSize: '0.75rem', color: '#666' }}>
              Connected: {account.slice(0, 6)}...{account.slice(-4)}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;