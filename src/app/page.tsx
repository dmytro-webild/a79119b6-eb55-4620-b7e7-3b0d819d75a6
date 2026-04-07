"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactText from '@/components/sections/contact/ContactText';
import FeatureCardSeven from '@/components/sections/feature/FeatureCardSeven';
import FooterCard from '@/components/sections/footer/FooterCard';
import HeroSplitDoubleCarousel from '@/components/sections/hero/HeroSplitDoubleCarousel';
import MediaAbout from '@/components/sections/about/MediaAbout';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="text-shift"
        defaultTextAnimation="reveal-blur"
        borderRadius="rounded"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleApple
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Collection",
          id: "collection",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Luxury Watch Store"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitDoubleCarousel
      background={{
        variant: "gradient-bars",
      }}
      title="Luxury Watch Store ⌚"
      description="Discover our exclusive collection of high-quality premium timepieces designed for modern style."
      leftCarouselItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/watch-blank-paper-father-s-day_23-2147683462.jpg?_wi=1",
          imageAlt: "Luxury Timepiece",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/man-looking-his-watch_53876-13503.jpg?_wi=1",
          imageAlt: "Classic Watch",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-gold-chain-white-background_23-2149836434.jpg?_wi=1",
          imageAlt: "Gold Watch",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/man-using-his-smartwatch-before-training_23-2148605616.jpg?_wi=1",
          imageAlt: "Sport Watch",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/cropped-image-confident-handsome-man_171337-16770.jpg?_wi=1",
          imageAlt: "Business Watch",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/circular-clock-outdoors-still-life_23-2150436128.jpg?_wi=1",
          imageAlt: "Automatic Watch",
        },
      ]}
      rightCarouselItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-clock-with-time-change_23-2149241142.jpg?_wi=1",
          imageAlt: "Chronograph",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/watch-blank-paper-father-s-day_23-2147683462.jpg?_wi=2",
          imageAlt: "Luxury Timepiece",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/man-looking-his-watch_53876-13503.jpg?_wi=2",
          imageAlt: "Classic Watch",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-gold-chain-white-background_23-2149836434.jpg?_wi=2",
          imageAlt: "Gold Watch",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/man-using-his-smartwatch-before-training_23-2148605616.jpg?_wi=2",
          imageAlt: "Sport Watch",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/cropped-image-confident-handsome-man_171337-16770.jpg?_wi=2",
          imageAlt: "Business Watch",
        },
      ]}
      buttons={[
        {
          text: "Shop Now",
          href: "https://wa.me/923XXXXXXXXX",
        },
      ]}
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/man-looking-his-watch_53876-13503.jpg",
          alt: "Client 1",
        },
        {
          src: "http://img.b2bpic.net/free-photo/top-view-gold-chain-white-background_23-2149836434.jpg",
          alt: "Client 2",
        },
        {
          src: "http://img.b2bpic.net/free-photo/man-using-his-smartwatch-before-training_23-2148605616.jpg",
          alt: "Client 3",
        },
        {
          src: "http://img.b2bpic.net/free-photo/cropped-image-confident-handsome-man_171337-16770.jpg",
          alt: "Client 4",
        },
        {
          src: "http://img.b2bpic.net/free-photo/circular-clock-outdoors-still-life_23-2150436128.jpg",
          alt: "Client 5",
        },
      ]}
      avatarText="Trusted by 500+ satisfied collectors"
      marqueeItems={[
        {
          type: "text",
          text: "Premium Craftsmanship",
        },
        {
          type: "text",
          text: "Global Shipping",
        },
        {
          type: "text",
          text: "100% Authentic",
        },
        {
          type: "text",
          text: "Luxury Gold Edition",
        },
        {
          type: "text",
          text: "Limited Series",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <MediaAbout
      useInvertedBackground={false}
      title="About Our Craft"
      description="We offer high-quality luxury watches with modern designs and premium finishing. Our goal is to provide stylish and reliable watches for every occasion."
      imageSrc="http://img.b2bpic.net/free-photo/man-looking-his-watch_53876-13503.jpg?_wi=3"
      imageAlt="About our luxury watches"
    />
  </div>

  <div id="collection" data-section="collection">
      <ProductCardTwo
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      products={[
        {
          id: "1",
          brand: "Luxury",
          name: "Classic Watch",
          price: "Rs. 5,000",
          rating: 5,
          reviewCount: "120",
          imageSrc: "http://img.b2bpic.net/free-photo/man-looking-his-watch_53876-13503.jpg?_wi=4",
        },
        {
          id: "2",
          brand: "Luxury",
          name: "Gold Watch",
          price: "Rs. 8,000",
          rating: 5,
          reviewCount: "85",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-gold-chain-white-background_23-2149836434.jpg?_wi=3",
        },
        {
          id: "3",
          brand: "Luxury",
          name: "Sport Watch",
          price: "Rs. 4,500",
          rating: 4,
          reviewCount: "92",
          imageSrc: "http://img.b2bpic.net/free-photo/man-using-his-smartwatch-before-training_23-2148605616.jpg?_wi=3",
        },
        {
          id: "4",
          brand: "Luxury",
          name: "Business Watch",
          price: "Rs. 12,000",
          rating: 5,
          reviewCount: "45",
          imageSrc: "http://img.b2bpic.net/free-photo/cropped-image-confident-handsome-man_171337-16770.jpg?_wi=3",
        },
        {
          id: "5",
          brand: "Luxury",
          name: "Automatic Watch",
          price: "Rs. 15,000",
          rating: 5,
          reviewCount: "67",
          imageSrc: "http://img.b2bpic.net/free-photo/circular-clock-outdoors-still-life_23-2150436128.jpg?_wi=2",
        },
        {
          id: "6",
          brand: "Luxury",
          name: "Chronograph",
          price: "Rs. 9,000",
          rating: 4,
          reviewCount: "110",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-clock-with-time-change_23-2149241142.jpg?_wi=2",
        },
      ]}
      title="Our Collection"
      description="Explore our handpicked range of premium timepieces."
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardSeven
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          title: "Premium Quality",
          description: "High-quality watches with premium finishing.",
          imageSrc: "http://img.b2bpic.net/free-photo/man-looking-his-watch_53876-13503.jpg?_wi=5",
          imageAlt: "Quality",
        },
        {
          title: "Affordable Prices",
          description: "Luxury that fits your budget perfectly.",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-gold-chain-white-background_23-2149836434.jpg?_wi=4",
          imageAlt: "Pricing",
        },
        {
          title: "Latest Designs",
          description: "Stay ahead with our modern watch designs.",
          imageSrc: "http://img.b2bpic.net/free-photo/cropped-image-confident-handsome-man_171337-16770.jpg?_wi=4",
          imageAlt: "Designs",
        },
      ]}
      title="Why Choose Us"
      description="Commitment to excellence and customer satisfaction."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactText
      useInvertedBackground={false}
      background={{
        variant: "radial-gradient",
      }}
      text="📞 03XXXXXXXXX | 📍 Your City. Ready to upgrade your style?"
      buttons={[
        {
          text: "Order on WhatsApp",
          href: "https://wa.me/923XXXXXXXXX",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterCard
      logoText="Luxury Watch Store"
      copyrightText="© 2026 Luxury Watch Store"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
