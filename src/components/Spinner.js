import React from 'react';
import loading from './loading.gif';

const Spinner = () => {
  return (
    <div className="text-center">
      <img src={loading} alt="Loading..." style={{ width: "40px", height: "40px" }} />
    </div>
  );
};

export default Spinner;