import { useState, useCallback, useRef, useEffect } from "react";

export const useHttpClient = () => {
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState();

    const activeHttpREquests = useRef([]);

    const sendRequest = useCallback(async (url, method = 'GET', body = null, headers = {}) => {
        setIsLoading(true);
        const HttpAbortCtrll = new AbortController();
        activeHttpREquests.current.push(HttpAbortCtrll)

      try {
          const response = await fetch(url, {
              method,
              body,
              headers,
              signal: HttpAbortCtrll.signal
          });
  
          const responseData = await response.json();

          activeHttpREquests.current = activeHttpREquests.current.filter(
            reqCtrl => reqCtrl !== HttpAbortCtrll
          )
  
          if(!response.ok) {
              throw new Error(responseData.message);
          }

          setIsLoading(false);
          return responseData

      } catch (err) {
        if (err.name === 'AbortError') {
          setIsLoading(false);
          return;
        }
        setError(err.message);
        setIsLoading(false);
        throw err;
      }
      
    }, []);

    const clearError = () => {
        setError(null);
    };

    useEffect(() => {
        return () => {
            activeHttpREquests.current.forEach(abortCtrl => abortCtrl.abort())
        };
    }, [])

    return { isLoading, error, sendRequest, clearError}
}