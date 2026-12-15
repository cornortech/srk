import { Button } from '@nextui-org/react';
import { env } from '../../lib/env';

/**
 * Login Page for Task App
 * This page is shown when SSO fails or user tries to access directly
 */
export const LoginPage = () => {
  const handleGoToUniversity = () => {
    // Redirect to university login
    window.location.href = `${env.universityUrl}/auth/login`;
  };

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        padding: '2rem',
        textAlign: 'center',
      }}
    >
      <div
        style={{
          background: 'rgba(255,255,255,0.05)',
          borderRadius: '16px',
          padding: '3rem',
          maxWidth: '400px',
          width: '100%',
        }}
      >
        <h1
          style={{
            fontSize: '2rem',
            marginBottom: '1rem',
            color: '#b68938',
          }}
        >
          🎯 SRK Task
        </h1>

        <p
          style={{
            color: 'rgba(255,255,255,0.7)',
            marginBottom: '2rem',
            lineHeight: '1.6',
          }}
        >
          To access the SRK Task Program, please log in using the button below.
          You will be taken to the SRK sign-in page and brought back here
          automatically once you are signed in.
        </p>

        <Button
          color="warning"
          size="lg"
          className="w-full"
          onClick={handleGoToUniversity}
        >
          Log in
        </Button>

        <p
          style={{
            marginTop: '1.5rem',
            fontSize: '0.85rem',
            color: 'rgba(255,255,255,0.5)',
          }}
        >
          Multi-Domain SSO powered by SRK
        </p>
      </div>
    </div>
  );
};
