export const CERTIFICATE_NOTE =
  "Certificates from The SRK University are course completion certificates. They are not academic degrees or accredited qualifications.";

export function CertificateNote({ className = "" }: { className?: string }) {
  return (
    <p className={`text-sm text-gray-400 text-center ${className}`}>
      {CERTIFICATE_NOTE}
    </p>
  );
}
