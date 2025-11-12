import React from 'react';
import { Layout } from "@/components/Layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MessageCircle } from 'lucide-react'; // Assuming lucide-react is available

const Changelog: React.FC = () => {
  const books = [
    {
      title: 'காலம் சமீபமாயிர்க்கிறது – தொகுதி 2',
      description: 'தற்கால உலகில் மனிதனின் சிருஷ்டிப்பைபற்றியும், உலக தோற்றத்தை பற்றியும் உலக விஞ்ஞானிகள் பல காலகணக்குகளை குறிப்பிடும் அதே தருணத்தில், தேவனின் சத்திய வேதமானது மனிதனின் சிருஷ்டிப்பு, இயேசுவின் முதல் மற்றும் இரண்டாம் வருகை பற்றி, வேதத்தின் புறஜாதியாருக்கு தேவன் கொடுத்த காலங்கள், இஸ்ரயேல் இனத்தார் அனுசரித்த யூபிலியின் காலகணக்கு, அந்திகிறிஸ்து குறித்த காலங்கள் மேலும் வேதத்தில் மறைந்துவைக்கப்பட்டுள்ள ஆழமான காலங்களை தேவன் அவரது வார்த்தைகளை கொண்டு வெளிப்படுத்தி உள்ளார்.',
      badge: 'Upcoming Release',
      badgeVariant: 'default' as const,
      image: '/book.svg'
    },
    {
      title: 'உம்முடைய ராஜ்யம் வருவதாக – தொகுதி 3',
      description: 'நமது இரட்சகரின் முதலாம் வருகையில், அவர் போதித்த உபதேசங்களும், உவமைகளும் தேவனின் இராஜ்யத்தை பற்றியே இருந்தது. இத்தகைய தேவனின் இராஜ்யத்தின் ஆயத்த காலங்களை பற்றியும், இராஜ்யத்தை பற்றியும், அதன் ஏற்பாட்டிற்கு தேவன் நியமித்த காலங்களை சத்திய வேதத்தின் மூலம் ஆராய்ந்து, தேவனின் இராஜ்யத்தின் செயல்பாடுகளை எளிதாக புரிந்துகொள்ள, இந்த புத்தகத்தை ஆழமாக ஆராய்வது அவசியமாக உள்ளது.',
      badge: 'Coming Soon',
      badgeVariant: 'outline' as const,
      image: '/book.svg'
    },
    {
      title: 'அர்மகெதோன் யுத்தம் – தொகுதி 4',
      description: 'நாம் வாழும் உலகமானது, மாபெரும் 2 உலக போர்களை சந்தித்துள்ளது. தற்காலத்தில், இனி இத்தகைய உலக போர் வராதபடி பல நாடுகள், பல உடன்படிக்கைகள் செய்தாலும், தேவன் அவரது சத்திய வசனத்தின் மூலமாக அர்மகெதோன் யுத்தத்தை (3 உலக போர்) ஏற்பாடு செய்துள்ளார். அதன் ஆயத்த நடவடிக்கைகள், அந்த ஆயத்த வேளையில் அந்திகிறிஸ்து அமைப்பின் பங்கு பற்றியும், அந்த அமைப்பின் வீழ்ச்சி பற்றியும், தேவனின் இராஜ்யம் ஆயத்தமாக ஏற்படும் உலக நாடுகள் மத்தியிலான யுத்தங்கள் பற்றியும், இந்த சுவிசேஷ யுகத்தின் சதாப்தத்தின் முடிவை பற்றியும் சத்திய வேதத்தில் தேவன் மறைத்து வைத்திருந்த இரகசியமானது, இந்த புத்தகத்தில் மிக தெளிவாக வெளிக்கொண்டு வரப்பட்டுள்ளது.',
      badge: 'Coming Soon',
      badgeVariant: 'outline' as const,
      image: '/book.svg'
    },
    {
      title: 'தேவனுக்கும் மனிதனுக்கும் இடையே ஒப்புரவாகுதல் – தொகுதி 5',
      description: 'தேவனால் சிருஷ்டிக்கப்பட்ட ஆதாம், ஏதேன் தோட்டத்தில் பாவம் செய்த போது, தேவனிடத்தில் இருந்து சாபத்தை மட்டும் வாங்க வில்லை. ஆதாமிற்கும் தேவனுக்கும் இடையேயான மாபெரும் உன்னத தொடர்பு முறிந்து போனது. இத்தகைய ஆதாமிற்கு சரிநிகர் சமான விலையாகவும், ஆதாம் இழந்து போன தேவ உறவை புதிப்பிக்க ஒரு மத்தியஸ்தராக இருந்து, எப்படி கர்த்தர் ஒப்புரவாகுதலின் பணியினை சிறப்பாக முடித்து வைக்கப்போகிறார் என்ற தேவனின் தெய்வீக திட்டத்தின் வெளிப்பாட்டை இந்த புத்தகம் வெளிக்கெணர்கிறது.',
      badge: 'Coming Soon',
      badgeVariant: 'outline' as const,
      image: '/book.svg'
    },
    {
      title: 'புது சிருஷ்டி – தொகுதி 6',
      description: '“ஒருவன் கிறிஸ்துவுக்குள்ளிருந்தால் புதுச்சிருஷ்டியாயிருக்கிறான். பழையவைகள் ஒழிந்துபோயின, எல்லாம் புதிதாயின.” என்று 2 கொரிந்தியர் 5:17ல் வாசிக்கிறோம். இத்தகைய புது சிருஷ்டியை பற்றியும், அதன் சபை அமைப்பு, ஞானஸ்நானம், திருமணம், குடும்பம், சபையின் மத்தியில் நமது பங்கு, நமது ஊழியம், மரணம், இராப்போஜனம் பற்றியும்,… இது போன்ற பல தெய்வீக ஆலோசனைகளை இந்த புத்தகத்தின் வாயிலாக காண தேவன் கிருபை செய்துள்ளார். இத்தகைய குறிப்பேட்டை படிப்பதாக மாத்திரம் அல்லாது, அதன் பிரகாரமாக வாழும் போது கிறிஸ்துவின் பிரதிபலிப்பாக வாழவும், மாம்சத்தை ஜெயி கொள்ளவும் உதவுகிறது.',
      badge: 'Coming Soon',
      badgeVariant: 'outline' as const,
      image: '/book.svg'
    }
  ];

  const versionFeatures = [
    'Initial app structure with chapter navigation.',
    'Theme toggle for light/dark mode.',
    'Search functionality for content.',
    'Tamil and English page numbering for chapters.'
  ];

  return (
    <Layout>
      <div className="min-h-screen py-8 px-4 animate-fade-in">
        <div className="max-w-6xl mx-auto space-y-8">
          {/* Version Section */}
          <section className="animate-fade-in">
            <Card className="bg-muted border-border">
              <CardHeader className="text-center">
                <CardTitle className="text-3xl font-bold text-accent-foreground">Version 1.1</CardTitle>
                <CardDescription className="text-sm text-muted-foreground">
                  Released on October 2, 2025
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-0">
                <ul className="space-y-2">
                  {versionFeatures.map((feature, index) => (
                    <li key={index} className="flex items-center space-x-2 animate-fade-in [animation-delay:calc(0.1s*var(--i))]" style={{ '--i': index } as React.CSSProperties}>
                      <div className="w-2 h-2 bg-accent rounded-full" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </section>

          {/* Upcoming Section */}
          <section className="animate-fade-in">
            <h2 className="text-2xl font-bold text-accent-foreground mb-6">Upcoming</h2>
            <div className="grid grid-cols-1 gap-6">
              {books.map((book, index) => (
                <Card key={index} className="group hover:scale-105 transition-transform duration-300 animate-fade-in [animation-delay:calc(0.2s*var(--i))]" style={{ '--i': index } as React.CSSProperties}>
                  <CardContent className="p-6">
                    <div className="flex items-center mb-4">
                      <img src={book.image} alt="Book" className="w-12 h-12 mr-4 rounded" />
                      <div className="flex-1">
                        <CardTitle className="text-lg font-semibold text-foreground line-clamp-2 font-tiro-tamil">{book.title}</CardTitle>
                        <Badge variant={book.badgeVariant} className="mt-2">{book.badge}</Badge>
                      </div>
                    </div>
                    <CardDescription className="text-sm text-muted-foreground line-clamp-3 font-tiro-tamil">{book.description}</CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          {/* Contact Support Section */}
          <section className="animate-fade-in">
            <Card>
              <CardHeader>
                <CardTitle className="text-xl font-bold text-accent-foreground">Contact Us</CardTitle>
                <CardDescription>
                  Reach out for corrections, suggestions, or help.
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild className="bg-accent hover:bg-accent/90 text-accent-foreground">
                  <a href="https://wa.me/919790369256?text=Shalom%20Brother" target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="w-4 h-4 mr-2" />
                    Admin
                  </a>
                </Button>
              </CardContent>
            </Card>
          </section>
        </div>
      </div>
    </Layout>
  );
};

export default Changelog;
