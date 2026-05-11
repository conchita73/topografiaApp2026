/* eslint-disable */

const config = {
  appId: 'com.topografia.app',
  appName: 'TopografiaApp',
  webDir: 'www',

  server: {
    //url: 'http://192.168.1.138:8100',
    cleartext: true,
     androidScheme: 'http',
  /*  allowNavigation: [
      'http://192.168.1.138',
      'http://192.168.1.138:8000',
      'http://localhost'
    ]*/
    allowNavigation: [
      '192.168.1.138',
      'localhost'
    ]
  },
   android: {
    allowMixedContent: true
  },
  

  cordova: {
    preferences: {
      ScrollEnabled: 'false',
      BackupWebStorage: 'none',
      SplashMaintainAspectRatio: 'true',
      FadeSplashScreenDuration: '300',
      SplashShowOnlyFirstTime: 'false',
      SplashScreen: 'screen',
      SplashScreenDelay: '3000'
    }
  }
};

export default config;


