'use client';

import React from 'react';
import MacOSMenuBar from '@/components/ui/mac-os-menu-bar';

/**
 * Default Demo - Basic MacOS Menu Bar
 *
 * Clean demo showing just the menu bar component.
 */
export default function DefaultDemo() {
  return (
    <div style={{
      width: '100vw',
      height: '100vh',
      background: '#ffffff',
      position: 'relative',
      overflow: 'hidden'
    }}>
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%'
      }}>
        <MacOSMenuBar
          onMenuAction={() => {
            // Menu action handler - could be extended for actual functionality
          }}
        />
      </div>
    </div>
  );
}
