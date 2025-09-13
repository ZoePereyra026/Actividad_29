import React from 'react';

function Saludo({ nombre, children }) {
  return (
    <>
      {children} {nombre}
    </>
  );
}

export default Saludo;
