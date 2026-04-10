const Buttons = ({ children, type = 'button', disabled, className = '', ...props }) => {
  return (
    <button
      type={type}
      disabled={disabled}
      className={`btn-primary ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Buttons;

