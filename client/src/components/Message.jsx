const Message = ({ type = 'info', children }) => (
  <div className={`message msg-${type}`}>{children}</div>
);
export default Message;
