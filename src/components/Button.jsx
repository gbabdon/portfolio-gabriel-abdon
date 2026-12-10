import { Link } from 'react-router-dom';

export default function Button({ to, tone = 'outline', className = '', children, ...props }) {
  const classes = 'button inline-flex items-center justify-center gap-2.5 border font-semibold ' +
    'transition-colors motion-reduce:transition-none button-' + tone + ' ' + className;
  if (to) return <Link className={classes} to={to} {...props}>{children}</Link>;
  return <button className={classes} type="button" {...props}>{children}</button>;
}
