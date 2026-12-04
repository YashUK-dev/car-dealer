import { Link } from "react-router-dom";

import "./PublicFeedbackState.css";

function PublicFeedbackState({
  eyebrow,
  title,
  message,
  variant = "empty",
  actionLabel,
  onAction,
  linkLabel,
  linkTo,
}) {
  return (
    <div
      className={`public-state-box ${variant === "error" ? "is-error" : ""}`}
      role={variant === "error" ? "alert" : "status"}
    >
      {eyebrow && <span className="public-state-eyebrow">{eyebrow}</span>}
      {title && <h3 className="public-state-title">{title}</h3>}
      <p className="public-state-message">{message}</p>

      {(actionLabel || (linkLabel && linkTo)) && (
        <div className="public-state-actions">
          {actionLabel && onAction && (
            <button
              type="button"
              className="public-state-button"
              onClick={onAction}
            >
              {actionLabel}
            </button>
          )}

          {linkLabel && linkTo && (
            <Link to={linkTo} className="public-state-link">
              {linkLabel}
            </Link>
          )}
        </div>
      )}
    </div>
  );
}

export default PublicFeedbackState;
