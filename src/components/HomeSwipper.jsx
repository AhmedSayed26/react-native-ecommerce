import {
  ArrowRight,
  Gift,
  Leaf,
  Percent,
  ShoppingBag,
  ShoppingBasket,
  Truck,
} from "lucide-react-native";
import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Carousel } from "react-native-reanimated-carousel";

const colors = {
  mint: "#E8F7EE",
  mintSoft: "#D4EFDF",
  mintSoftAlt: "#DDF3E6",
  mintBlob: "#C8EBD6",
  mintBlobAlt: "#D7F2E2",
  green: "#1C8850",
  greenDark: "#0F3B30",
  greenLeaf: "#3FA86A",
  yellow: "#F5C518",
  gray: "#6B7280",
  red: "#EF4444",
  orange: "#F97316",
  white: "#FFFFFF",
  border: "#C8EBD6",
  dotInactive: "#D1D5DB",
};

const banners = [
  {
    id: "1",
    titleDark: "Big Deals,",
    titleGreen: "Bigger Savings!",
    subtitle: "Shop smart and save more with FreshCart.",
    cta: "Shop Now",
    Illustration: DealsIllustration,
  },
  {
    id: "2",
    titleDark: "Fresh Picks,",
    titleGreen: "Every Day!",
    subtitle: "Farm-fresh groceries delivered to your door.",
    cta: "Shop Now",
    Illustration: FreshIllustration,
  },
  {
    id: "3",
    titleDark: "Free Fast",
    titleGreen: "Delivery!",
    subtitle: "Orders arrive in under 30 minutes.",
    cta: "Order Now",
    Illustration: DeliveryIllustration,
  },
];

const CAROUSEL_HEIGHT = 168;

function DealsIllustration() {
  return (
    <View style={styles.illustrationWrap}>
      <View style={[styles.blob, styles.dealsBlobLarge]} />
      <View style={[styles.blob, styles.dealsBlobSmall]} />
      <View style={styles.illustrationCenter}>
        <View style={styles.dealsBag}>
          <ShoppingBag size={34} color={colors.white} strokeWidth={2} />
        </View>
        <View style={[styles.badge, styles.dealsPercent]}>
          <Percent size={14} color={colors.white} strokeWidth={2.5} />
        </View>
        <View style={[styles.badge, styles.dealsGiftYellow]}>
          <Gift size={14} color={colors.green} strokeWidth={2.2} />
        </View>
        <View style={[styles.badge, styles.dealsGiftWhite]}>
          <Gift size={12} color={colors.green} strokeWidth={2.2} />
        </View>
        <Leaf
          size={16}
          color={colors.greenLeaf}
          strokeWidth={2}
          style={styles.dealsLeaf}
        />
      </View>
    </View>
  );
}

function FreshIllustration() {
  return (
    <View style={styles.illustrationWrap}>
      <View style={[styles.blob, styles.freshBlobLarge]} />
      <View style={[styles.blob, styles.freshBlobSmall]} />
      <View style={styles.illustrationCenter}>
        <View style={styles.freshBasket}>
          <ShoppingBasket size={36} color={colors.white} strokeWidth={2} />
        </View>
        <View style={[styles.dot, styles.freshRed]} />
        <View style={[styles.dot, styles.freshYellow]} />
        <View style={[styles.dot, styles.freshOrange]} />
        <Leaf
          size={18}
          color={colors.greenLeaf}
          strokeWidth={2}
          style={styles.freshLeaf}
        />
      </View>
    </View>
  );
}

function DeliveryIllustration() {
  return (
    <View style={styles.illustrationWrap}>
      <View style={[styles.blob, styles.deliveryBlobLarge]} />
      <View style={[styles.blob, styles.deliveryBlobSmall]} />
      <View style={styles.illustrationCenter}>
        <View style={styles.deliveryBox}>
          <Truck size={34} color={colors.white} strokeWidth={2} />
        </View>
        <View style={[styles.badge, styles.deliveryBadge]}>
          <Text style={styles.deliveryBadgeText}>30</Text>
        </View>
        <View style={[styles.badge, styles.deliveryBag]}>
          <ShoppingBag size={14} color={colors.green} strokeWidth={2.2} />
        </View>
      </View>
    </View>
  );
}

function BannerSlide({ item }) {
  const Illustration = item.Illustration;

  return (
    <View style={styles.slide}>
      <View style={[styles.wave, styles.waveRight]} />
      <View style={[styles.wave, styles.waveBottom]} />
      <View style={[styles.wave, styles.waveLeft]} />

      <View style={styles.slideContent}>
        <View style={styles.copy}>
          <View>
            <Text style={styles.titleDark}>{item.titleDark}</Text>
            <Text style={styles.titleGreen}>{item.titleGreen}</Text>
          </View>

          <Text style={styles.subtitle} numberOfLines={2}>
            {item.subtitle}
          </Text>

          <Pressable style={styles.cta}>
            <Text style={styles.ctaText}>{item.cta}</Text>
            <ArrowRight size={13} color={colors.white} strokeWidth={2.5} />
          </Pressable>
        </View>

        <View style={styles.illustrationSlot}>
          <Illustration />
        </View>
      </View>
    </View>
  );
}

export default function HomeSwipper() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <View>
      <Carousel
        style={{
          width: "100%",
          height: CAROUSEL_HEIGHT,
        }}
        data={banners}
        defaultIndex={0}
        loop={true}
        autoplay={true}
        autoPlayInterval={2500}
        autoFillData={false}
        onSnapToItem={(index) => {
          setActiveIndex(index);
        }}
        renderItem={({ item, index }) => {
          return <BannerSlide item={item} />;
        }}
      />
      <View style={styles.dots}>
        {banners.map((item, index) => (
          <View
            key={item.id}
            style={[
              styles.dotIndicator,
              activeIndex === index && styles.dotActive,
            ]}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  slide: {
    flex: 1,
    overflow: "hidden",
    borderRadius: 14,
    backgroundColor: colors.mint,
  },
  wave: {
    position: "absolute",
    borderRadius: 999,
  },
  waveRight: {
    right: -32,
    top: -40,
    height: 160,
    width: 160,
    backgroundColor: colors.mintSoft,
  },
  waveBottom: {
    bottom: -48,
    right: 40,
    height: 112,
    width: 112,
    backgroundColor: colors.mintSoftAlt,
  },
  waveLeft: {
    left: -24,
    bottom: 0,
    height: 80,
    width: 80,
    backgroundColor: colors.mintBlobAlt,
    opacity: 0.7,
  },
  slideContent: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  copy: {
    flex: 1.15,
    paddingRight: 8,
    justifyContent: "center",
    gap: 6,
  },
  titleDark: {
    fontSize: 17,
    fontWeight: "700",
    lineHeight: 20,
    color: colors.greenDark,
  },
  titleGreen: {
    fontSize: 17,
    fontWeight: "700",
    lineHeight: 20,
    color: colors.green,
  },
  subtitle: {
    fontSize: 11,
    lineHeight: 16,
    color: colors.gray,
  },
  cta: {
    marginTop: 6,
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    borderRadius: 999,
    backgroundColor: colors.green,
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  ctaText: {
    fontSize: 12,
    fontWeight: "600",
    color: colors.white,
  },
  illustrationSlot: {
    flex: 1,
    height: "100%",
  },
  illustrationWrap: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  illustrationCenter: {
    position: "relative",
    alignItems: "center",
    justifyContent: "center",
  },
  blob: {
    position: "absolute",
    borderRadius: 999,
  },
  dealsBlobLarge: {
    right: 8,
    top: 12,
    height: 64,
    width: 64,
    backgroundColor: colors.mintBlob,
  },
  dealsBlobSmall: {
    bottom: 8,
    left: 4,
    height: 40,
    width: 40,
    backgroundColor: colors.mintBlobAlt,
  },
  dealsBag: {
    height: 78,
    width: 68,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 16,
    backgroundColor: colors.green,
  },
  badge: {
    position: "absolute",
    alignItems: "center",
    justifyContent: "center",
  },
  dealsPercent: {
    right: -12,
    top: -8,
    height: 28,
    width: 28,
    borderRadius: 999,
    backgroundColor: colors.yellow,
  },
  dealsGiftYellow: {
    left: -16,
    bottom: 4,
    height: 32,
    width: 32,
    borderRadius: 8,
    backgroundColor: colors.yellow,
  },
  dealsGiftWhite: {
    right: -20,
    bottom: 0,
    height: 28,
    width: 28,
    borderRadius: 8,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
  },
  dealsLeaf: {
    position: "absolute",
    top: -10,
    left: 8,
  },
  freshBlobLarge: {
    right: 4,
    top: 16,
    height: 56,
    width: 56,
    backgroundColor: colors.mintBlob,
  },
  freshBlobSmall: {
    bottom: 12,
    left: 8,
    height: 36,
    width: 36,
    backgroundColor: colors.mintBlobAlt,
  },
  freshBasket: {
    height: 78,
    width: 78,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 999,
    backgroundColor: colors.green,
  },
  dot: {
    position: "absolute",
    borderRadius: 999,
  },
  freshRed: {
    left: -12,
    top: 8,
    height: 24,
    width: 24,
    backgroundColor: colors.red,
  },
  freshYellow: {
    right: -8,
    top: 0,
    height: 20,
    width: 20,
    backgroundColor: colors.yellow,
  },
  freshOrange: {
    bottom: 4,
    right: -16,
    height: 24,
    width: 24,
    backgroundColor: colors.orange,
  },
  freshLeaf: {
    position: "absolute",
    top: -8,
    right: 10,
  },
  deliveryBlobLarge: {
    right: 8,
    top: 8,
    height: 48,
    width: 48,
    backgroundColor: colors.mintBlob,
  },
  deliveryBlobSmall: {
    bottom: 16,
    left: 4,
    height: 32,
    width: 32,
    backgroundColor: colors.mintBlobAlt,
  },
  deliveryBox: {
    height: 74,
    width: 74,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 24,
    backgroundColor: colors.green,
  },
  deliveryBadge: {
    right: -16,
    top: 12,
    height: 28,
    width: 28,
    borderRadius: 999,
    backgroundColor: colors.yellow,
  },
  deliveryBadgeText: {
    fontSize: 10,
    fontWeight: "700",
    color: colors.white,
  },
  deliveryBag: {
    left: -12,
    bottom: 0,
    height: 28,
    width: 40,
    borderRadius: 6,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
  },
  dots: {
    marginTop: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  dotIndicator: {
    width: 8,
    height: 8,
    borderRadius: 10,
    backgroundColor: colors.dotInactive,
  },
  dotActive: {
    width: 20,
    backgroundColor: colors.green,
  },
});
