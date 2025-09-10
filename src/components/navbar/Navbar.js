import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import logo from "../../images/logo/logo.png";
import { Button, Modal, Spinner } from "react-bootstrap";
import { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./navbar.css";

function NavBar({ walletAddress, setWalletAddress, onWalletConnect, onWalletDisconnect }) {
  const [showWalletModal, setShowWalletModal] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [selectedWallet, setSelectedWallet] = useState(null);

  const wallets = [
    { id: 'metamask', name: 'MetaMask', icon: '🦊', description: 'Connect to Metamask wallet' },
    { id: 'coinbase', name: 'Coinbase Wallet', icon: '🔵', description: 'Connect to Coinbase Wallet' },
    { id: 'walletconnect', name: 'WalletConnect', icon: '🔗', description: 'Connect WalletConnect' }
  ];

  const connectWallet = async (walletId) => {
    setSelectedWallet(walletId);
    setIsConnecting(true);
    
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const fakeAddress = '0x' + Math.random().toString(16).substr(2, 40);
    setWalletAddress(fakeAddress);
    setIsConnecting(false);
    setShowWalletModal(false);
    
    if (onWalletConnect) {
      onWalletConnect(fakeAddress);
    }
  };

  const disconnectWallet = () => {
    setWalletAddress(null);
    setSelectedWallet(null);
    if (onWalletDisconnect) {
      onWalletDisconnect();
    }
  };

  const formatAddress = (address) => {
    if (!address) return '';
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  return (
    <>
      <Navbar expand="lg" className="py-3">
        <Container>
          <Navbar.Brand href="#" className="me-lg-5">
            <img className="logo" src={logo} alt="logo" />
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="navbarScroll" />
          <Navbar.Collapse id="navbarScroll">
            <Nav className="me-auto my-2 my-lg-0" navbarScroll>
              <Nav.Link href="#action1">Marketplace</Nav.Link>
              <Nav.Link href="#action2" className="px-lg-3">
                About Us
              </Nav.Link>
              <Nav.Link href="#action3">Developers</Nav.Link>
            </Nav>
          </Navbar.Collapse>
          <div className="d-flex align-items-center order">
            <span className="line d-lg-inline-block d-none"></span>
            <i className="fa-regular fa-heart me-3"></i>
            
            {walletAddress ? (
              <div className="dropdown">
                <Button
                  variant="success"
                  className="d-none d-lg-inline-block dropdown-toggle"
                  data-bs-toggle="dropdown"
                  style={{ 
                    backgroundColor: '#10b981', 
                    borderColor: '#10b981',
                    fontSize: '14px'
                  }}
                  id="walletDropdown"
                >
                  🟢 {formatAddress(walletAddress)}
                </Button>
                <ul className="dropdown-menu" aria-labelledby="walletDropdown">
                  <li>
                    <span className="dropdown-item-text small text-muted">
                      Connected to {wallets.find(w => w.id === selectedWallet)?.name || 'Wallet'}
                    </span>
                  </li>
                  <li>
                    <span className="dropdown-item-text small font-monospace">
                      {walletAddress}
                    </span>
                  </li>
                  <li><hr className="dropdown-divider" /></li>
                  <li>
                    <button className="dropdown-item text-danger" onClick={disconnectWallet}>
                      <i className="fa-solid fa-power-off me-2"></i>
                      Disconnect
                    </button>
                  </li>
                </ul>
              </div>
            ) : (
              <Button
                variant="primary"
                className="btn-primary d-none d-lg-inline-block"
                onClick={() => setShowWalletModal(true)}
              >
                Connect Wallet
              </Button>
            )}
          </div>
        </Container>
      </Navbar>

      <Modal 
        show={showWalletModal} 
        onHide={() => setShowWalletModal(false)}
        centered
        size="md"
      >
        <Modal.Header closeButton className="border-0">
          <Modal.Title>Connect Your Wallet</Modal.Title>
        </Modal.Header>
        <Modal.Body className="px-4 pb-4">
          <p className="text-muted mb-4">
            Choose your preferred wallet to connect and start bidding on properties
          </p>
          
          <div className="d-grid gap-3">
            {wallets.map((wallet) => (
              <button
                key={wallet.id}
                onClick={() => connectWallet(wallet.id)}
                disabled={isConnecting}
                className="btn btn-outline-primary p-3 text-start d-flex align-items-center"
                style={{ 
                  border: '2px solid #e9ecef',
                  borderRadius: '12px',
                  transition: 'all 0.2s'
                }}
                onMouseEnter={(e) => {
                  if (!isConnecting) {
                    e.target.style.borderColor = '#0d6efd';
                    e.target.style.backgroundColor = '#f8f9ff';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isConnecting) {
                    e.target.style.borderColor = '#e9ecef';
                    e.target.style.backgroundColor = 'transparent';
                  }
                }}
              >
                <span className="fs-3 me-3">{wallet.icon}</span>
                <div className="flex-grow-1">
                  <div className="fw-semibold text-dark">{wallet.name}</div>
                  <small className="text-muted">{wallet.description}</small>
                </div>
                {isConnecting && selectedWallet === wallet.id && (
                  <Spinner animation="border" size="sm" />
                )}
              </button>
            ))}
          </div>
          
          <div className="mt-4 p-3 bg-warning bg-opacity-10 border border-warning border-opacity-25 rounded">
            <div className="d-flex align-items-start">
              <i className="fa-solid fa-shield-halved text-warning me-2 mt-1"></i>
              <small className="text-warning-emphasis">
                <strong>Demo Mode:</strong> This is a demonstration. No real wallet connection will be made.
              </small>
            </div>
          </div>
        </Modal.Body>
      </Modal>
    </>
  );
}

export default NavBar;