// Import bootstrap react components
import { Button, Card, Container, Modal, Spinner, Alert } from "react-bootstrap";
// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";
// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
// import required modules
import { Pagination, Navigation } from "swiper/modules";
import CountDown from "../components/functions/CountDown";
// import framer motion
import { motion } from "framer-motion";
import AnimationTitles from "../components/functions/AnimationTitles";
import { useState } from "react";

function Properties({ walletAddress }) {
  const [showCheckoutModal, setShowCheckoutModal] = useState(false);
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [checkoutStep, setCheckoutStep] = useState('details'); // details, payment, processing, success, error
  const [selectedToken, setSelectedToken] = useState('ETH');
  const [isProcessing, setIsProcessing] = useState(false);
  const [transactionHash, setTransactionHash] = useState(null);

  const tokens = [
    { symbol: 'ETH', name: 'Ethereum', rate: 1 },
    { symbol: 'USDC', name: 'USD Coin', rate: 2400 },
    { symbol: 'USDT', name: 'Tether', rate: 2400 }
  ];

  // Property data extracted from your original code
  const properties = [
    {
      id: 1,
      name: "Cottage «Forrest 1»",
      agency: "@Red Oak Realty",
      price: "29.71",
      image: require("../images/properties/picture-of-a-wooden-building-in-the-forest.webp"),
      countdown: { h: 9, m: 45, s: 8 },
      liked: false
    },
    {
      id: 2,
      name: "Freshness",
      agency: "@ERA Ukraine Real Estate",
      price: "14.81",
      image: require("../images/properties/pexels-stan-krotov-12737424 1.webp"),
      countdown: { h: 29, m: 15, s: 10 },
      liked: true
    },
    {
      id: 3,
      name: "Wish house",
      agency: "@UA real estate agency",
      price: "16.62",
      image: require("../images/properties/pexels-rachel-claire-8112843 1.webp"),
      countdown: { h: 23, m: 6, s: 1 },
      liked: false
    },
    {
      id: 4,
      name: "Spruce",
      agency: "@Dream House",
      price: "17.01",
      image: require("../images/properties/david-kovalenko-9-qFzV9a2Zc-unsplash.webp"),
      countdown: { h: 10, m: 30, s: 58 },
      liked: false
    },
    {
      id: 5,
      name: "Residence Rybna",
      agency: "@UA real estate agency",
      price: "29.71",
      image: require("../images/properties/house_big-1.webp"),
      countdown: { h: 18, m: 21, s: 8 },
      liked: false
    },
    {
      id: 6,
      name: "Blue Sky",
      agency: "@ERA Ukraine Real Estate",
      price: "17.31",
      image: require("../images/properties/house_big.webp"),
      countdown: { h: 23, m: 16, s: 11 },
      liked: false
    }
  ];

  // Active on select a tab
  function active(e) {
    let act = document.querySelectorAll(".active");
    act[0].classList.remove("active");
    e.target.classList.add("active");
  }

  // Like button of properties - updated to work with individual property state
  function like(e, propertyId) {
    e.stopPropagation(); // Prevent event bubbling
    return e.target.classList.value === "fa-regular fa-heart like"
      ? (e.target.classList.value = "fa-solid fa-heart like text-danger")
      : (e.target.classList.value = "fa-regular fa-heart like");
  }

  const handleBidClick = (property) => {
    if (!walletAddress) {
      // Show a more user-friendly notification
      const alertModal = document.createElement('div');
      alertModal.innerHTML = `
        <div class="alert alert-warning alert-dismissible fade show position-fixed" style="top: 20px; right: 20px; z-index: 9999;" role="alert">
          <strong>Wallet Required!</strong> Please connect your wallet first to place a bid.
          <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
        </div>
      `;
      document.body.appendChild(alertModal);
      setTimeout(() => {
        if (alertModal.parentNode) {
          alertModal.parentNode.removeChild(alertModal);
        }
      }, 5000);
      return;
    }
    setSelectedProperty(property);
    setShowCheckoutModal(true);
    setCheckoutStep('details');
  };

  const calculateTokenAmount = (ethPrice, token) => {
    if (token.symbol === 'ETH') return ethPrice;
    return (parseFloat(ethPrice) * token.rate).toFixed(2);
  };

  const processPayment = async () => {
    setIsProcessing(true);
    setCheckoutStep('processing');
    
    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    if (Math.random() > 0.1) {
      const fakeTxHash = '0x' + Math.random().toString(16).substr(2, 64);
      setTransactionHash(fakeTxHash);
      setCheckoutStep('success');
    } else {
      setCheckoutStep('error');
    }
    setIsProcessing(false);
  };

  const closeModal = () => {
    setShowCheckoutModal(false);
    setSelectedProperty(null);
    setCheckoutStep('details');
    setTransactionHash(null);
    setIsProcessing(false);
    setSelectedToken('ETH');
  };

  const formatAddress = (address) => {
    if (!address) return '';
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };


  const renderPropertyCard = (property, index) => (
    <Card className="bg-black-100 rounded" key={property.id}>
      <Card.Body className="p-2">
        <div className="rounded overflow-hidden position-relative">
          <Card.Img
            variant="top"
            alt="img"
            src={property.image}
          />
          <i 
            className={property.liked ? "fa-solid fa-heart like text-danger" : "fa-regular fa-heart like"} 
            onClick={(e) => like(e, property.id)}
          ></i>
        </div>
        <h5 className="mt-2 text-white fw-normal">
          {property.name}
        </h5>
        <p className="gray-90">{property.agency}</p>
        <div className="d-flex">
          <div className="me-3">
            <CountDown h={property.countdown.h} m={property.countdown.m} s={property.countdown.s} />
            <span className="gray-90">Remaining Time</span>
          </div>
          <div className="text-end flex-grow-1">
            <h6 className="text-white">{property.price} ETH</h6>
            <span className="gray-90 d-block mb-2">Current Bid</span>
            <Button 
              variant={walletAddress ? "primary" : "outline-primary"} 
              size="sm"
              onClick={() => handleBidClick(property)}
              className="w-100"
              style={{ fontSize: '12px' }}
            >
              {walletAddress ? "Place Bid" : "Connect Wallet to Bid"}
            </Button>
          </div>
        </div>
      </Card.Body>
    </Card>
  );

  return (
    <>
      <div className="properties">
        <Container>
          <AnimationTitles
            className="title mx-auto"
            title="Discover more properties"
          />
          <div className="tabs d-flex justify-content-start justify-content-sm-center align-items-center flex-nowrap w-lg-50">
            <Swiper
              className="mySwiper overflow-none"
              grabCursor={true}
              spaceBetween={15}
              slidesPerView={6}
              breakpoints={{
                0: {
                  slidesPerView: 3,
                },
                768: {
                  slidesPerView: 6,
                },
              }}
            >
              <SwiperSlide>
                <Button className="ms-0 bg-black-100 border-0" onClick={active}>
                  All
                </Button>
              </SwiperSlide>
              <SwiperSlide>
                <Button
                  className="ms-0 bg-black-100 border-0 active"
                  onClick={active}
                >
                  Cottage
                </Button>
              </SwiperSlide>
              <SwiperSlide>
                <Button className="ms-0 bg-black-100 border-0" onClick={active}>
                  Chalet
                </Button>
              </SwiperSlide>
              <SwiperSlide>
                <Button className="ms-0 bg-black-100 border-0" onClick={active}>
                  Manor
                </Button>
              </SwiperSlide>
              <SwiperSlide>
                <Button className="ms-0 bg-black-100 border-0" onClick={active}>
                  Penthouse
                </Button>
              </SwiperSlide>
              <SwiperSlide>
                <Button className="ms-0 bg-black-100 border-0" onClick={active}>
                  Farmhouse
                </Button>
              </SwiperSlide>
              <SwiperSlide>
                <Button className="ms-0 bg-black-100 border-0" onClick={active}>
                  Duplex
                </Button>
              </SwiperSlide>
            </Swiper>
          </div>

          <motion.div
            initial={{ x: -80 }}
            whileInView={{ x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Swiper
              slidesPerView={4}
              spaceBetween={15}
              grabCursor={true}
              loop={true}
              pagination={{
                clickable: true,
                dynamicBullets: true,
              }}
              breakpoints={{
                0: {
                  slidesPerView: 1,
                },
                520: {
                  slidesPerView: 2,
                },
                768: {
                  slidesPerView: 3,
                },
                992: {
                  slidesPerView: 4,
                },
                1198: {
                  slidesPerView: 5,
                },
              }}
              navigation={true}
              modules={[Pagination, Navigation]}
              className="mySwiper mt-4"
            >
              {properties.map((property, index) => (
                <SwiperSlide key={`${property.id}-${index}`}>
                  {renderPropertyCard(property, index)}
                </SwiperSlide>
              ))}
             
              {properties.map((property, index) => (
                <SwiperSlide key={`${property.id}-duplicate-${index}`}>
                  {renderPropertyCard(property, index)}
                </SwiperSlide>
              ))}
            </Swiper>
          </motion.div>
        </Container>
      </div>


      <Modal 
        show={showCheckoutModal} 
        onHide={closeModal}
        centered
        size="md"
        backdrop="static"
      >
        <Modal.Header closeButton className="border-0">
          <Modal.Title>
            {checkoutStep === 'details' && 'Place Your Bid'}
            {checkoutStep === 'payment' && 'Confirm Payment'}
            {checkoutStep === 'processing' && 'Processing Transaction'}
            {checkoutStep === 'success' && 'Bid Successful!'}
            {checkoutStep === 'error' && 'Transaction Failed'}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body className="px-4 pb-4">
          {checkoutStep === 'details' && selectedProperty && (
            <>
              <div className="d-flex gap-3 mb-4">
                <img 
                  src={selectedProperty.image} 
                  alt={selectedProperty.name}
                  style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: '8px' }}
                />
                <div>
                  <h5 className="mb-1">{selectedProperty.name}</h5>
                  <p className="text-muted mb-1">{selectedProperty.agency}</p>
                  <strong className="text-primary">{selectedProperty.price} ETH</strong>
                </div>
              </div>

              <Alert variant="success" className="mb-4">
                <i className="fa-solid fa-check-circle me-2"></i>
                <strong>Wallet Connected:</strong> {formatAddress(walletAddress)}
              </Alert>

              <div className="mb-4">
                <label className="form-label fw-semibold mb-3">Select Payment Token</label>
                <div className="row g-2">
                  {tokens.map((token) => (
                    <div className="col-4" key={token.symbol}>
                      <button
                        onClick={() => setSelectedToken(token.symbol)}
                        className={`btn w-100 p-3 text-center ${
                          selectedToken === token.symbol
                            ? 'btn-primary'
                            : 'btn-outline-secondary'
                        }`}
                        style={{ borderRadius: '12px' }}
                      >
                        <div className="small fw-semibold">{token.symbol}</div>
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-light rounded p-3 mb-4">
                <div className="d-flex justify-content-between align-items-center">
                  <span>You will pay:</span>
                  <strong className="text-primary fs-5">
                    {calculateTokenAmount(selectedProperty.price, tokens.find(t => t.symbol === selectedToken))} {selectedToken}
                  </strong>
                </div>
              </div>

              <Button 
                variant="primary" 
                className="w-100 py-3"
                onClick={() => setCheckoutStep('payment')}
              >
                Continue to Payment
              </Button>
            </>
          )}

          {checkoutStep === 'payment' && selectedProperty && (
            <>
              <div className="text-center mb-4">
                <h5>Confirm Your Bid</h5>
                <p className="text-muted">Review your transaction details</p>
              </div>

              <div className="border rounded p-3 mb-4">
                <div className="d-flex justify-content-between mb-2">
                  <span>Property:</span>
                  <span className="fw-semibold">{selectedProperty.name}</span>
                </div>
                <div className="d-flex justify-content-between mb-2">
                  <span>Current Bid:</span>
                  <span>{selectedProperty.price} ETH</span>
                </div>
                <div className="d-flex justify-content-between mb-2">
                  <span>Payment Method:</span>
                  <span>{selectedToken}</span>
                </div>
                <div className="d-flex justify-content-between mb-2">
                  <span>Gas Fee:</span>
                  <span className="text-muted">~$12</span>
                </div>
                <hr />
                <div className="d-flex justify-content-between fw-bold">
                  <span>Total Amount:</span>
                  <span className="text-primary">
                    {calculateTokenAmount(selectedProperty.price, tokens.find(t => t.symbol === selectedToken))} {selectedToken}
                  </span>
                </div>
              </div>

              <div className="d-grid gap-2">
                <Button 
                  variant="success" 
                  className="py-3"
                  onClick={processPayment}
                  disabled={isProcessing}
                >
                  {isProcessing ? (
                    <>
                      <Spinner animation="border" size="sm" className="me-2" />
                      Processing...
                    </>
                  ) : (
                    'Confirm & Place Bid'
                  )}
                </Button>
                <Button 
                  variant="outline-secondary"
                  onClick={() => setCheckoutStep('details')}
                  disabled={isProcessing}
                >
                  Back
                </Button>
              </div>
            </>
          )}

          {checkoutStep === 'processing' && (
            <div className="text-center py-5">
              <Spinner animation="border" variant="primary" className="mb-4" style={{ width: '3rem', height: '3rem' }} />
              <h5>Transaction in Progress</h5>
              <p className="text-muted">Please wait while we process your bid...</p>
              <div className="bg-info bg-opacity-10 border border-info border-opacity-25 rounded p-3 mt-4">
                <small className="text-info-emphasis">
                  <i className="fa-solid fa-clock me-2"></i>
                  This usually takes 1-3 minutes
                </small>
              </div>
            </div>
          )}

          {checkoutStep === 'success' && selectedProperty && (
            <div className="text-center py-4">
              <div className="bg-success bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-4" 
                   style={{ width: '80px', height: '80px' }}>
                <i className="fa-solid fa-check text-success" style={{ fontSize: '2rem' }}></i>
              </div>
              <h5 className="mb-3">Bid Placed Successfully!</h5>
              <p className="text-muted mb-4">
                Your bid for <strong>{selectedProperty.name}</strong> has been submitted to the blockchain.
              </p>

              <div className="bg-light rounded p-3 mb-4 text-start">
                <div className="small">
                  <div className="d-flex justify-content-between mb-2">
                    <span className="text-muted">Transaction Hash:</span>
                    <span className="font-monospace small">{formatAddress(transactionHash)}</span>
                  </div>
                  <div className="d-flex justify-content-between mb-2">
                    <span className="text-muted">Amount:</span>
                    <span>{calculateTokenAmount(selectedProperty.price, tokens.find(t => t.symbol === selectedToken))} {selectedToken}</span>
                  </div>
                  <div className="d-flex justify-content-between">
                    <span className="text-muted">Status:</span>
                    <span className="text-success fw-semibold">Confirmed</span>
                  </div>
                </div>
              </div>

              <Button variant="primary" className="w-100" onClick={closeModal}>
                Close
              </Button>
            </div>
          )}

          {checkoutStep === 'error' && (
            <div className="text-center py-4">
              <div className="bg-danger bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-4" 
                   style={{ width: '80px', height: '80px' }}>
                <i className="fa-solid fa-times text-danger" style={{ fontSize: '2rem' }}></i>
              </div>
              <h5 className="mb-3">Transaction Failed</h5>
              <p className="text-muted mb-4">
                Your bid could not be processed. Please try again.
              </p>

              <Alert variant="danger" className="mb-4">
                <small>
                  <strong>Error:</strong> Insufficient funds or network congestion detected.
                </small>
              </Alert>

              <div className="d-grid gap-2">
                <Button variant="primary" onClick={() => setCheckoutStep('payment')}>
                  Try Again
                </Button>
                <Button variant="outline-secondary" onClick={closeModal}>
                  Cancel
                </Button>
              </div>
            </div>
          )}
        </Modal.Body>
      </Modal>
    </>
  );
}

export default Properties;