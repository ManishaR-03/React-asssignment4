
import React, { useState } from 'react';
import { Button, Space } from 'antd';

const Counter = () => {
  const [count, setCount] = useState(0);

  const increment = () => setCount(prev => prev + 1);
  const decrement = () => setCount(prev => prev - 1);
  const reset = () => setCount(0);
  const delayedIncrement = () => {
    setTimeout(() => setCount(prev => prev + 1), 1000);
  };

  const countColor = count < 0 ? 'red' : count > 0 ? 'green' : 'black';

  return (
    <div style={{ textAlign: 'center', marginTop: '2rem' }}>
      <h2 style={{ color: countColor }}>{count}</h2>
      <Space>
        <Button type="primary" onClick={increment}>Increment</Button>
        <Button danger onClick={decrement}>Decrement</Button>
        <Button onClick={reset}>Reset</Button>
        <Button onClick={delayedIncrement}>+1 after 1s</Button>
      </Space>
    </div>
  );
};

export default Counter;