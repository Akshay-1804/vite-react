// ConnectWalletButton.jsx
import PropTypes from 'prop-types';

const ConnectWalletButton = ({ onClick, ...props }) => (
  <button
    className="btn"
    onClick={onClick}
    aria-label="Connect Wallet"
    {...props}
  >
    Connect Wallet
  </button>
);

ConnectWalletButton.propTypes = {
  onClick: PropTypes.func
};

export default ConnectWalletButton;
