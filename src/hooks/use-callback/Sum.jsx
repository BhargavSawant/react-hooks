import React, { useMemo } from "react";

const Sum = React.memo(({ number }) => {
  const total = useMemo(() => {
    let sum = 0;

    for (let i = 1; i <= number; i++) {
      sum += i;
    }
    return sum;
  }, [number]);

  console.log("3) Sum - render");
  return (
    <div>
      <h2>This callback example {total}</h2>
    </div>
  );
});

export default Sum;
