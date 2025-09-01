import jwt_decode from 'jwt-decode';
// If using TypeScript, ensure types are available:
// import type { JwtPayload } from 'jwt-decode';

export interface GoogleUser {
  email: string;
  name: string;
  picture?: string;
}

export function decodeGoogleCredential(credential: string): GoogleUser | null {
  try {
    // Debug: log credential
    // console.log('Google credential:', credential);
  const decoded: any = jwt_decode(credential);
    // Debug: log decoded object
    // console.log('Decoded Google user:', decoded);
    if (!decoded || !decoded.email || !decoded.name) return null;
    return {
      email: decoded.email,
      name: decoded.name,
      picture: decoded.picture,
    };
  } catch (e) {
    // console.error('Failed to decode Google credential:', e);
    return null;
  }
}
