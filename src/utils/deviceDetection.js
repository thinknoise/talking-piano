/**
 * Detect if the user is on a mobile or tablet device
 * @returns {boolean} true if on mobile or tablet
 */
export function isMobileOrTablet() {
  // Check user agent
  const userAgent = navigator.userAgent || navigator.vendor || window.opera;
  
  // Check for mobile/tablet patterns
  const mobileRegex = /android|webos|iphone|ipad|ipod|blackberry|iemobile|opera mini/i;
  const isMobileUA = mobileRegex.test(userAgent.toLowerCase());
  
  // Check for touch support
  const hasTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
  
  // Check screen size (tablets and phones typically under 1024px)
  const isSmallScreen = window.innerWidth <= 1024;
  
  return isMobileUA || (hasTouch && isSmallScreen);
}

/**
 * Check if specifically on iPad
 * @returns {boolean}
 */
export function isIPad() {
  const userAgent = navigator.userAgent || navigator.vendor || window.opera;
  return /ipad/i.test(userAgent.toLowerCase()) || 
         (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
}

/**
 * Check if specifically on iPhone
 * @returns {boolean}
 */
export function isIPhone() {
  const userAgent = navigator.userAgent || navigator.vendor || window.opera;
  return /iphone/i.test(userAgent.toLowerCase());
}
