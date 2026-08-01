import React from 'react';

import './Card.css';

const Card = props => {
  return (
    <div className={`card ${props.className}`} style={props.style}>
      {props.children}
    </div>
  );
};

export default Card;  
// this props are transferred to file UserItem.jsx and then to file Avatar.jsx and then to file Card.jsx.

//this component expects the following props from the parent component:
// className: additional class names to be added to the card (optional)
// style: additional styles to be added to the card (optional)
// children: the content to be displayed inside the card (optional)