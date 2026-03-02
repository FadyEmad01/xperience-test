import { InfiniteSlider } from "@/components/ui/infinite-slider";

export default function Partners() {
  const partners = [
    { src: 'https://dashboard.xperience-eg.com//partners/68d53bb7b25e4.png', alt: 'Apple Music logo' },
    { src: 'https://dashboard.xperience-eg.com//partners/68d53c0ee8dbe.png', alt: 'Chrome logo' },
    { src: 'https://dashboard.xperience-eg.com//partners/68d53be1a2be7.png', alt: 'Strava logo' },
    { src: 'https://dashboard.xperience-eg.com//partners/68fdf503c04a3.png', alt: 'Nintendo logo' },
    { src: 'https://dashboard.xperience-eg.com//partners/691aec47d98e0.png', alt: 'Jquery logo' },
    { src: 'https://dashboard.xperience-eg.com//partners/691aed1e6da92.png', alt: 'Prada logo' },
    { src: 'https://dashboard.xperience-eg.com//partners/695d28a255b6b.png', alt: 'Partner logo' },
    { src: 'https://dashboard.xperience-eg.com//partners/6980bec8acc4f.png', alt: 'Partner logo' },
    { src: 'https://dashboard.xperience-eg.com//partners/6980be995828f.png', alt: 'Partner logo' },
  ];

  return (
    <InfiniteSlider gap={100} reverse speedOnHover={50}>
      {partners.map((partner, index) => (
        <img
          key={index}
          src={partner.src}
          alt={partner.alt}
          className='h-[50px] w-auto mt-18  transition-all duration-300'
          style={{
            filter: 'grayscale(100%) invert(1)'
          }}
        />
      ))}
    </InfiniteSlider>
  );
}