import { palette, type Banner } from '@ecommerce/shared';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { router, type Href } from 'expo-router';
import { ArrowRight } from 'lucide-react-native';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { FlatList, Linking, useWindowDimensions, View, type NativeScrollEvent, type NativeSyntheticEvent } from 'react-native';
import { useReducedMotion } from 'react-native-reanimated';
import Svg, { Path } from 'react-native-svg';
import heroArt from '@/assets/images/hero-village-to-city.webp';
import { C } from '@/lib/theme';
import { Display, PressableScale, Txt } from '../ui';

function openLink(url: string | null) {
  if (!url) return;
  if (/^https?:\/\//i.test(url)) void Linking.openURL(url);
  else router.push(url.replace(/^\/category\//, '/category/') as Href);
}

/** The "village to city" artwork (same picture as the website banner), 1242 × 724. */
const ART_RATIO = 1242 / 724;
/** Height of the copy above the artwork: brand line, two-line headline, three lines of points, button. */
const COPY_HEIGHT = 272;
/** Hero text may grow with the phone's font size, but only this much, so it stays inside the banner. */
const FONT_CAP = 1.15;

const BRAND_POINTS = ['Spices', 'Pickles & Preserves', 'Organic Produce', 'Handloom & Textiles', 'Home & Kitchen', 'Handicrafts', 'and More'];

interface Slide {
  id: string;
  /** Plain text for screen readers. */
  label: string;
  title: ReactNode;
  points?: string[];
  subtitle?: string | null;
  cta: string | null;
  onPress?: () => void;
}

/** The leaf mark beside "uru" in the banner's brand line. */
function LeafMark() {
  return (
    <Svg width={18} height={18} viewBox="0 0 24 24">
      <Path
        fill={C.white}
        fillRule="evenodd"
        d="M21.5 2.5C11.6 2.5 4.6 6.6 4.6 14c0 1.6.4 3 1.1 4.3L3 21l1 1 2.7-2.7c1.3.7 2.7 1.1 4.3 1.1 7.4 0 10.5-7.9 10.5-17.9ZM17.4 6.4c-4 2.6-7.2 6-9.6 10.3l1.3.7c2.3-4.1 5.4-7.4 9.2-9.9l-.9-1.1Z"
      />
    </Svg>
  );
}

/** One banner: brand line and copy on the deep green, the artwork along the bottom fading up into it. */
function HeroSlide({ slide, width, height, first }: { slide: Slide; width: number; height: number; first: boolean }) {
  const artHeight = Math.round(width / ART_RATIO);
  return (
    <PressableScale
      onPress={slide.onPress}
      disabled={!slide.onPress}
      scaleTo={0.985}
      accessibilityLabel={`${slide.label}${slide.subtitle ? `. ${slide.subtitle}` : ''}`}
      accessibilityRole={slide.onPress ? 'link' : 'image'}
      style={{ width, height }}
      className="overflow-hidden rounded-3xl bg-leaf"
    >
      <Image source={heroArt} style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: artHeight }} contentFit="cover" priority={first ? 'high' : 'normal'} />
      <LinearGradient colors={[palette.leaf, 'rgba(7,52,22,0)']} style={{ position: 'absolute', left: 0, right: 0, top: height - artHeight, height: 72 }} />
      <View className="px-5 pt-6">
        <View className="flex-row items-center">
          <LeafMark />
          <Display className="ml-1.5 text-h4 text-white" maxFontSizeMultiplier={FONT_CAP}>
            uru
          </Display>
          <View className="mx-3 h-5 w-px bg-white/30" />
          <Txt
            weight="semibold"
            // Narrow phones (≈360 dp) need tighter letters for the whole line to fit.
            className={`flex-1 uppercase text-turmeric-200 ${width < 330 ? 'text-[11px] tracking-[0.4px]' : 'text-caption tracking-[1.2px]'}`}
            numberOfLines={1}
            adjustsFontSizeToFit
            minimumFontScale={0.75}
            maxFontSizeMultiplier={FONT_CAP}
          >
            Village to City Marketplace
          </Txt>
        </View>
        <Display className="mt-4 text-h2 text-white" numberOfLines={3} maxFontSizeMultiplier={FONT_CAP}>
          {slide.title}
        </Display>
        {slide.points ? (
          // Each point carries a leading dot; the clipping wrapper hides the dot that starts a new line.
          <View className="mt-3 overflow-hidden">
            <View className="-ml-5 flex-row flex-wrap">
              {slide.points.map((p) => (
                <View key={p} className="flex-row">
                  <Txt className="w-5 text-center text-small text-white/70" maxFontSizeMultiplier={FONT_CAP}>
                    •
                  </Txt>
                  <Txt className="text-small text-white/90" maxFontSizeMultiplier={FONT_CAP}>
                    {p}
                  </Txt>
                </View>
              ))}
            </View>
          </View>
        ) : slide.subtitle ? (
          <Txt className="mt-3 text-small text-white/85" numberOfLines={3} maxFontSizeMultiplier={FONT_CAP}>
            {slide.subtitle}
          </Txt>
        ) : null}
        {slide.cta ? (
          <View className="mt-5 h-11 flex-row items-center gap-2 self-start rounded-full bg-saffron-500 px-6">
            <Txt weight="semibold" className="text-small text-white" maxFontSizeMultiplier={FONT_CAP}>
              {slide.cta}
            </Txt>
            <ArrowRight size={18} color={C.white} />
          </View>
        ) : null}
      </View>
    </PressableScale>
  );
}

/**
 * Home hero: the "village to city" banner (same design as the website). The brand slide always comes first; banners
 * scheduled in the admin (placement home_hero) follow with their own copy over the same artwork.
 */
export function HeroCarousel({ banners }: { banners: Banner[] }) {
  const { width: screen } = useWindowDimensions();
  const width = screen - 40;
  // Copy on top, artwork below (its faded top tucks under the button). Narrow phones get room for an extra line.
  const height = Math.round(COPY_HEIGHT + (width < 330 ? 40 : 0) + width / ART_RATIO - 28);
  const reduced = useReducedMotion();
  const ref = useRef<FlatList<Slide>>(null);
  const [index, setIndex] = useState(0);
  const [interacting, setInteracting] = useState(false);

  const slides: Slide[] = [
    {
      id: 'brand',
      label: 'Authentic Village Goods, Delivered to Your City',
      title: (
        <>
          {'Authentic Village Goods,\nDelivered to '}
          <Display className="text-h2 text-turmeric-400">Your City</Display>
        </>
      ),
      points: BRAND_POINTS,
      cta: 'Shop Now',
      onPress: () => router.push('/products'),
    },
    ...banners.map((b) => ({
      id: b.id,
      label: b.title,
      title: b.title,
      subtitle: b.subtitle,
      cta: b.link_url ? b.cta_label || 'Shop now' : null,
      onPress: b.link_url ? () => openLink(b.link_url) : undefined,
    })),
  ];
  const count = slides.length;

  useEffect(() => {
    if (count < 2 || reduced || interacting) return;
    const t = setInterval(() => {
      setIndex((i) => {
        const next = (i + 1) % count;
        ref.current?.scrollToIndex({ index: next, animated: true });
        return next;
      });
    }, 6000);
    return () => clearInterval(t);
  }, [count, reduced, interacting]);

  const onEnd = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    setIndex(Math.round(e.nativeEvent.contentOffset.x / (width + 12)));
    setInteracting(false);
  };

  return (
    <View accessibilityLabel="Featured offers">
      <FlatList
        ref={ref}
        data={slides}
        horizontal
        keyExtractor={(s) => s.id}
        showsHorizontalScrollIndicator={false}
        snapToInterval={width + 12}
        decelerationRate="fast"
        contentContainerStyle={{ paddingHorizontal: 20, gap: 12 }}
        onScrollBeginDrag={() => setInteracting(true)}
        onMomentumScrollEnd={onEnd}
        getItemLayout={(_, i) => ({ length: width + 12, offset: (width + 12) * i, index: i })}
        renderItem={({ item, index: i }) => <HeroSlide slide={item} width={width} height={height} first={i === 0} />}
      />
      {count > 1 && (
        <View className="mt-3 flex-row justify-center gap-1.5" accessibilityLabel={`Slide ${index + 1} of ${count}`}>
          {slides.map((s, i) => (
            <View key={s.id} className={`h-1.5 rounded-full ${i === index ? 'w-6 bg-forest-700' : 'w-1.5 bg-forest-700/25'}`} />
          ))}
        </View>
      )}
    </View>
  );
}

/** Secondary promo banners (placement = home_strip). */
export function StripBanners({ banners }: { banners: Banner[] }) {
  const { width: screen } = useWindowDimensions();
  if (!banners.length) return null;
  return (
    <View className="gap-3 px-5">
      {banners.slice(0, 3).map((b) => (
        <PressableScale key={b.id} onPress={() => openLink(b.link_url)} disabled={!b.link_url} accessibilityLabel={b.title} className="overflow-hidden rounded-3xl bg-forest-800" style={{ height: (screen - 40) * 0.5 }}>
          <Image source={{ uri: b.mobile_image_url || b.image_url }} style={{ position: 'absolute', inset: 0 }} contentFit="cover" transition={300} cachePolicy="memory-disk" />
          <LinearGradient colors={['transparent', 'rgba(10,42,29,0.85)']} style={{ position: 'absolute', inset: 0 }} />
          <View className="flex-1 justify-end p-5">
            <Display className="text-[22px] text-cream">{b.title}</Display>
            {b.subtitle ? <Txt className="mt-1 text-[13px] text-cream/80">{b.subtitle}</Txt> : null}
          </View>
        </PressableScale>
      ))}
    </View>
  );
}
