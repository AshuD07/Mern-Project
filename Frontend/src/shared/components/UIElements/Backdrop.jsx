import React from 'react';
import ReactDOM from 'react-dom';

import './Backdrop.css'

const Backdrop = props => {
  return ReactDOM.createPortal(
    <div className='backdrop' onClick={props.onClick}></div>,
    document.getElementById('backdrop-hook')
  );
};

// the backdrop-hook will be added inside the index.html

export default Backdrop