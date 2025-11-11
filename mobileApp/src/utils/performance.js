// Performance optimization utilities for Android API 35 and 16KB page size

import { InteractionManager, Platform } from 'react-native';

// Memory management for 16KB page size optimization
export const MemoryManager = {
  // Optimize image loading for smaller page sizes
  getOptimizedImageSize: (originalWidth, originalHeight, maxSize = 1024) => {
    const ratio = Math.min(maxSize / originalWidth, maxSize / originalHeight);
    return {
      width: Math.floor(originalWidth * ratio),
      height: Math.floor(originalHeight * ratio)
    };
  },

  // Lazy loading utility
  scheduleAfterInteraction: (callback) => {
    return InteractionManager.runAfterInteractions(callback);
  },

  // Memory cleanup utility
  cleanupResources: (resources = []) => {
    resources.forEach(resource => {
      if (resource && typeof resource.cleanup === 'function') {
        resource.cleanup();
      }
    });
  },

  // Batch operations for better memory efficiency
  batchOperations: (operations, batchSize = 10) => {
    return new Promise((resolve) => {
      let index = 0;
      const results = [];

      const processBatch = () => {
        const batch = operations.slice(index, index + batchSize);
        
        batch.forEach(operation => {
          results.push(operation());
        });

        index += batchSize;

        if (index < operations.length) {
          // Schedule next batch after current interactions
          InteractionManager.runAfterInteractions(processBatch);
        } else {
          resolve(results);
        }
      };

      processBatch();
    });
  }
};

// Android 35 specific optimizations
export const AndroidOptimizations = {
  // Check if running on Android 35+
  isAndroid35Plus: () => {
    return Platform.OS === 'android' && Platform.Version >= 35;
  },

  // Optimize for new Android security features
  getSecureHeaders: () => ({
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'DENY',
    'X-XSS-Protection': '1; mode=block',
    'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
  }),

  // Background processing optimization
  optimizeBackgroundTasks: (tasks) => {
    if (!AndroidOptimizations.isAndroid35Plus()) {
      return tasks;
    }

    // Implement background task optimization for Android 35
    return tasks.map(task => ({
      ...task,
      priority: task.priority || 'normal',
      timeout: Math.min(task.timeout || 30000, 25000), // Reduce timeout for better performance
    }));
  },

  // Network request optimization
  optimizeNetworkRequests: (config) => {
    return {
      ...config,
      timeout: Math.min(config.timeout || 10000, 8000),
      retries: Math.min(config.retries || 3, 2),
      compression: true,
    };
  }
};

// Performance monitoring
export const PerformanceMonitor = {
  measureRenderTime: (componentName, renderFunction) => {
    const startTime = Date.now();
    const result = renderFunction();
    const endTime = Date.now();
    
    if (__DEV__) {
      console.log(`${componentName} render time: ${endTime - startTime}ms`);
    }
    
    return result;
  },

  measureAsyncOperation: async (operationName, asyncFunction) => {
    const startTime = Date.now();
    try {
      const result = await asyncFunction();
      const endTime = Date.now();
      
      if (__DEV__) {
        console.log(`${operationName} completed in: ${endTime - startTime}ms`);
      }
      
      return result;
    } catch (error) {
      const endTime = Date.now();
      
      if (__DEV__) {
        console.error(`${operationName} failed after: ${endTime - startTime}ms`, error);
      }
      
      throw error;
    }
  },

  // Memory usage tracking
  trackMemoryUsage: (componentName) => {
    if (__DEV__ && global.performance && global.performance.memory) {
      const memory = global.performance.memory;
      console.log(`${componentName} memory usage:`, {
        used: Math.round(memory.usedJSHeapSize / 1048576) + 'MB',
        total: Math.round(memory.totalJSHeapSize / 1048576) + 'MB',
        limit: Math.round(memory.jsHeapSizeLimit / 1048576) + 'MB'
      });
    }
  }
};

// Bundle size optimization
export const BundleOptimizer = {
  // Lazy load components
  lazyImport: (importFunction) => {
    return React.lazy(importFunction);
  },

  // Code splitting utility
  splitBundle: (modules) => {
    return modules.reduce((acc, module) => {
      acc[module.name] = React.lazy(() => import(module.path));
      return acc;
    }, {});
  },

  // Remove unused dependencies check
  checkUnusedDependencies: () => {
    if (__DEV__) {
      console.warn('Run "npx depcheck" to find unused dependencies');
    }
  }
};

export default {
  MemoryManager,
  AndroidOptimizations,
  PerformanceMonitor,
  BundleOptimizer
};