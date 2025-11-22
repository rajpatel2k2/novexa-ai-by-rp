"use client";

import React, { useMemo } from 'react';
import { ConvexProvider, ConvexReactClient } from "convex/react";

// Create a singleton client instance
let convexClientInstance = null;

const getOrCreateConvexClient = () => {
    // Return existing instance if available
    if (convexClientInstance) {
        return convexClientInstance;
    }
    
    // Get the URL - works on both server and client for NEXT_PUBLIC_ vars
    const convexUrl = process.env.NEXT_PUBLIC_CONVEX_URL;
    
    if (!convexUrl) {
        console.error(
            '⚠️ NEXT_PUBLIC_CONVEX_URL is not set!\n' +
            'Please run "npx convex dev" to set up your Convex backend.\n' +
            'Creating placeholder client - Convex features will not work.'
        );
        // Create placeholder client - this maintains provider structure
        convexClientInstance = new ConvexReactClient('https://placeholder.convex.cloud');
    } else {
        // Create the actual client
        // This works on both server and client - connections only happen on client
        convexClientInstance = new ConvexReactClient(convexUrl);
    }
    
    return convexClientInstance;
};

const ConvexClientProvider = ({ children }) => {
    // Create client synchronously during render
    // This ensures it's available immediately for both SSR and client-side rendering
    const client = useMemo(() => {
        return getOrCreateConvexClient();
    }, []); // Empty deps - only create once

    // Always render ConvexProvider - this maintains consistent provider tree
    // The client will work on both server (for structure) and client (for actual connections)
    return (
        <ConvexProvider client={client}>
            {children}
        </ConvexProvider>
    );
};

export default ConvexClientProvider;
