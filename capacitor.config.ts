import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.saywhaaat.app',
  appName: 'Say Whaaat?',
  webDir: 'dist', // Ensure this matches your build folder (e.g., 'build' or 'dist')
  server: {
    androidScheme: 'https'
  },
  plugins: {
    SystemBars: {
      insetsHandling: 'css'
    }
  }
};

export default config;
