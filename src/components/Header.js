import Navbar from "./Navbar";

export default async function Header({ initialLogoUrl }) {
  let logoUrl = initialLogoUrl || null;
  
  if (!logoUrl) {
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/settings`, { next: { revalidate: 60 } });
      if (res.ok) {
        const settingsData = await res.json();
        if (settingsData?.logo_image) {
          logoUrl = settingsData.logo_image.startsWith("http")
            ? settingsData.logo_image
            : `${process.env.NEXT_PUBLIC_API_URL}${settingsData.logo_image}`;
        }
      }
    } catch (error) {
      console.error("Error fetching settings for logo", error);
    }
  }

  return <Navbar logoUrl={logoUrl} />;
}
