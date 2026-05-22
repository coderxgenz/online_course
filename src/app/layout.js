import "./globals.css";

export async function generateMetadata() {
  let settings = {};
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/settings`, { next: { revalidate: 60 } });
    if (res.ok) {
      settings = await res.json();
    }
  } catch (error) {
    console.error("Error fetching settings for metadata", error);
  }

  const faviconUrl = settings.favicon_image
    ? (settings.favicon_image.startsWith("http") ? settings.favicon_image : `${process.env.NEXT_PUBLIC_API_URL}${settings.favicon_image}`)
    : "/favicon.ico";

  return {
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
    title: {
      default: "École Couture | Fashion Institute - Online Course Sale",
      template: "%s | École Couture",
    },
    description: "Learn draping, digital sketching, pattern making & industry secrets from global designers. Flexible, self-paced, career-ready.",
    keywords: ["fashion institute", "online courses", "draping", "digital sketching", "pattern making", "fashion design"],
    icons: {
      icon: faviconUrl,
    },
    openGraph: {
      title: "École Couture | Fashion Institute",
      description: "Learn draping, digital sketching, pattern making & industry secrets from global designers.",
      url: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
      siteName: 'École Couture',
      images: [
        {
          url: 'https://placehold.co/1200x630/f4efe3/c59d5f?text=Ecole+Couture',
          width: 1200,
          height: 630,
          alt: 'École Couture Fashion Institute',
        }
      ],
      locale: 'en_US',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: 'École Couture | Fashion Institute',
      description: 'Learn draping, digital sketching, pattern making & industry secrets from global designers.',
      images: ['https://placehold.co/1200x630/f4efe3/c59d5f?text=Ecole+Couture'],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
  };
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        {/* Google Fonts */}
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,500&display=swap"
          rel="stylesheet"
        />
        {/* FontAwesome */}
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css"
        />
      </head>
      <body className="bg-cream text-dark min-h-screen">
        {children}
      </body>
    </html>
  );
}
