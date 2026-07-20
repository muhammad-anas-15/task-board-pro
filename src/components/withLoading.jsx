import { useState, useEffect } from 'react';

export function withLoading(Component) 
{
  return function WithLoading(props) 
  {
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => 
    {
      const timer = setTimeout(() => setIsLoading(false), 500);
      return () => clearTimeout(timer);
    }, []);

    if (isLoading) 
        {
      return <h3 style={{ textAlign: 'center', padding: '2rem' }}>Loading...</h3>;
    }
    return <Component {...props} />;
  };
}