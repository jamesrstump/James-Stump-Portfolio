#!/usr/bin/env node

/**
 * Cleanup script to kill any existing Vite dev servers on ports 5173 and 5174
 * This prevents port conflicts when starting a new dev server
 */

import { execSync } from 'child_process';

const ports = [5173, 5174];

console.log('🧹 Cleaning up old dev servers...');

function killProcessesOnPort(port) {
  try {
    // Find all processes using the port (including parent and child processes)
    const result = execSync(`lsof -ti:${port}`, { 
      encoding: 'utf8', 
      stdio: ['pipe', 'pipe', 'ignore'] 
    });
    
    const pids = result.trim().split('\n').filter(pid => pid.length > 0);
    
    if (pids.length > 0) {
      console.log(`   Stopping processes on port ${port} (PIDs: ${pids.join(', ')})`);
      
      // Force kill all processes immediately (dev servers don't need graceful shutdown)
      try {
        execSync(`kill -9 ${pids.join(' ')}`, { stdio: 'ignore' });
      } catch (e) {
        // Some processes might already be gone, try individual kills
        pids.forEach(pid => {
          try {
            execSync(`kill -9 ${pid}`, { stdio: 'ignore' });
          } catch (e2) {
            // Process already gone
          }
        });
      }
      
      // Also kill any vite processes running on these specific ports
      try {
        execSync(`pkill -f "vite.*517[34]" 2>/dev/null || true`, { stdio: 'ignore' });
      } catch (e) {
        // pkill might not be available or no processes found
      }
      
      return true;
    }
    return false;
  } catch (e) {
    // No processes found on this port, which is fine
    return false;
  }
}

let cleaned = false;
for (const port of ports) {
  if (killProcessesOnPort(port)) {
    cleaned = true;
  } else {
    console.log(`   Port ${port} is free`);
  }
}

if (!cleaned) {
  console.log('   No servers found to clean up');
}

console.log('✅ Cleanup complete!\n');
