import { Link } from 'react-router-dom';

export default function Button({ to, variant = 'primary', className = '', ...props }) {
  const classes = `btn btn-${variant} ${className}`.trim();
  return to ? <Link to={to} className={classes} {...props} /> : <button type="button" className={classes} {...props} />;
}
