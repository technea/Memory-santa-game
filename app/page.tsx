"use client"
import { sdk } from '@farcaster/miniapp-sdk';
import { useEffect } from 'react';

function App() {
    useEffect(() => {
        sdk.actions.ready();
    }, []);

    return(<h1>Memory Santa Game</h1>)
}

export default App;