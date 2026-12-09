const profiles = [
  { label: "واتساب", path: "M20.5 3.5A11.8 11.8 0 0 0 2 17.8L.5 23.5l5.9-1.5A11.8 11.8 0 0 0 20.5 3.5ZM12 21a9 9 0 0 1-4.9-1.4l-.4-.2-3.4.9.9-3.3-.3-.5A9.4 9.4 0 1 1 12 21Zm5.2-6.8c-.3-.2-1.8-.9-2.1-1s-.5-.2-.7.2l-1 1.2c-.2.2-.4.2-.7.1-1.8-.9-3-2-4-3.7-.2-.3 0-.5.2-.7l.6-.8c.2-.3.1-.5 0-.7L8.6 6.6c-.2-.5-.5-.5-.8-.5h-.6C6.4 6.1 5.7 7.4 5.7 8.6c0 2.7 3.4 6.4 6.5 7.8 2.8 1.3 4 1.1 4.8.5.6-.4 1-1.5 1-2 0-.3-.4-.5-.8-.7Z" },
  { label: "إنستغرام", url: "https://www.instagram.com/elektronstoreye/", path: "M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3Zm5 3a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm5.4-3.5a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4Z" },
  { label: "فيسبوك", url: "https://www.facebook.com/elektronstoreye/", path: "M14 22v-9h3l.5-3.5H14V7.3c0-1 .3-1.8 1.8-1.8H18V2.3C17.4 2.2 16.2 2 15 2c-3.1 0-5 1.9-5 5.2v2.3H7V13h3v9Z" },
  { label: "إكس", url: "https://x.com/elektronstoreye", path: "M3 3h5.4l4.8 6.4L18.8 3H21l-6.8 7.8L22 21h-5.5l-5.4-7.1L5 21H2.7l7.4-8.5Zm4.5 1.6H6.2l11.1 14.8h1.5Z" },
  { label: "تيك توك", url: "https://www.tiktok.com/@elektronstoreye", path: "M14 2h3c.3 2.4 1.8 4.3 5 4.6V10a9 9 0 0 1-5-1.6v7.3a6.6 6.6 0 1 1-6.7-6.6v3.5a3.1 3.1 0 1 0 3.7 3V2Z" },
  { label: "لينكدإن", url: "https://www.linkedin.com/company/elektronstoreye/", path: "M3 8h4v13H3Zm2-6a2.3 2.3 0 1 1 0 4.6A2.3 2.3 0 0 1 5 2Zm5 6h3.8v1.8c.8-1.4 2.1-2.1 3.8-2.1 3.2 0 4.4 2 4.4 5.4V21h-4v-7.1c0-1.8-.4-3-2-3-1.7 0-2.1 1.3-2.1 3V21H10Z" },
];

export default function SocialLinks({ whatsapp, className }: { whatsapp: string; className: string }) {
  return (
    <nav className={className} aria-label="وسائل التواصل الاجتماعي">
      {profiles.map(profile => (
        <a key={profile.label} href={profile.url ?? whatsapp} aria-label={profile.label} title={profile.label}>
          <svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor" aria-hidden="true">
            <path d={profile.path} fillRule="evenodd" />
          </svg>
        </a>
      ))}
    </nav>
  );
}
